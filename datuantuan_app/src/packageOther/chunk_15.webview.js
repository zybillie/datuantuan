$gwx15_XC_7 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_7 || [];
        function gz$gwx15_XC_7_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '常见问题']);
                Z([3, 'fi-']);
                Z([3, 'bxr']);
                Z([[7], [3, 'faqList']]);
                Z([3, 'fja']);
                Z([3, 'select']);
                Z([3, 'left']);
                Z([[6], [[7], [3, 'item']], [3, 'faqId']]);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'selectedListMap']], [[6], [[7], [3, 'item']], [3, 'faqId']]]);
                Z([3, 'fjb']);
                Z([3, 'bxs']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'question']]]);
                Z([3, 'fjc']);
                Z([a, [[6], [[7], [3, 'item']], [3, 'answer']]]);
                Z([3, 'PH']);
                Z([3, 'ak4']);
                Z(z[8]);
                Z([3, '删除']);
                Z([3, 'PG']);
                Z(z[17]);
                Z(z[8]);
                Z([3, '修改']);
                Z([3, 'fjd']);
                Z(z[20]);
                Z([3, 'ax2']);
                Z([3, 'd21']);
                Z([3, 'c2o']);
                Z([3, '新增常见问题']);
                Z([3, 'hk']);
                Z([3, 'handleSubmit']);
                Z([3, 'lf']);
                Z([a, [3, '确认(已选'], [[6], [[7], [3, 'selectedList']], [3, 'length']], [3, ')']]);
                Z([1, 32]);
                Z([1, 0]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_7 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_7 = true;
        var x = ['./packageOther/pages/chatAutoReplyCommonProblem/chatAutoReplyCommonProblem.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_7_1();
            var o00 = _n('r');
            _rz(z, o00, 'style', 0, e, s, gg);
            var cAAB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o00, cAAB);
            var oBAB = _n('v');
            _rz(z, oBAB, 'class', 2, e, s, gg);
            var lCAB = _n('v');
            _rz(z, lCAB, 'class', 3, e, s, gg);
            var aDAB = _v();
            _(lCAB, aDAB);
            var tEAB = function (bGAB, eFAB, oHAB, gg) {
                var oJAB = _n('v');
                _rz(z, oJAB, 'class', 5, bGAB, eFAB, gg);
                var fKAB = _mz(z, 'v', ['bind:tap', 6, 'class', 1, 'data-faqid', 2, 'data-idx', 3], [], bGAB, eFAB, gg);
                var cLAB = _n('m');
                _rz(z, cLAB, 'select', 10, bGAB, eFAB, gg);
                _(fKAB, cLAB);
                var hMAB = _n('v');
                _rz(z, hMAB, 'class', 11, bGAB, eFAB, gg);
                var oNAB = _n('v');
                _rz(z, oNAB, 'class', 12, bGAB, eFAB, gg);
                var cOAB = _oz(z, 13, bGAB, eFAB, gg);
                _(oNAB, cOAB);
                _(hMAB, oNAB);
                var oPAB = _n('v');
                _rz(z, oPAB, 'class', 14, bGAB, eFAB, gg);
                var lQAB = _oz(z, 15, bGAB, eFAB, gg);
                _(oPAB, lQAB);
                _(hMAB, oPAB);
                _(fKAB, hMAB);
                _(oJAB, fKAB);
                var aRAB = _mz(z, 'v', ['bind:tap', 16, 'class', 1, 'data-faqid', 2], [], bGAB, eFAB, gg);
                var tSAB = _oz(z, 19, bGAB, eFAB, gg);
                _(aRAB, tSAB);
                _(oJAB, aRAB);
                var eTAB = _mz(z, 'v', ['bind:tap', 20, 'class', 1, 'data-faqid', 2], [], bGAB, eFAB, gg);
                var bUAB = _oz(z, 23, bGAB, eFAB, gg);
                _(eTAB, bUAB);
                _(oJAB, eTAB);
                _(oHAB, oJAB);
                return oHAB;
            };
            aDAB.wxXCkey = 4;
            _2z(z, 4, tEAB, e, s, gg, aDAB, 'item', 'index', '');
            _(oBAB, lCAB);
            var oVAB = _n('v');
            _rz(z, oVAB, 'class', 24, e, s, gg);
            var xWAB = _mz(z, 'v', ['bind:tap', 25, 'class', 1], [], e, s, gg);
            var oXAB = _n('v');
            _rz(z, oXAB, 'class', 27, e, s, gg);
            _(xWAB, oXAB);
            var fYAB = _n('text');
            _rz(z, fYAB, 'class', 28, e, s, gg);
            var cZAB = _oz(z, 29, e, s, gg);
            _(fYAB, cZAB);
            _(xWAB, fYAB);
            _(oVAB, xWAB);
            _(oBAB, oVAB);
            var h1AB = _n('v');
            _rz(z, h1AB, 'class', 30, e, s, gg);
            var o2AB = _mz(z, 'v', ['bind:tap', 31, 'class', 1], [], e, s, gg);
            var c3AB = _oz(z, 33, e, s, gg);
            _(o2AB, c3AB);
            _(h1AB, o2AB);
            var o4AB = _n('t');
            _rz(z, o4AB, 'default', 34, e, s, gg);
            _(h1AB, o4AB);
            _(oBAB, h1AB);
            var l5AB = _n('t');
            _rz(z, l5AB, 'default', 35, e, s, gg);
            _(oBAB, l5AB);
            _(o00, oBAB);
            var a6AB = _n('an');
            _rz(z, a6AB, 'id', 36, e, s, gg);
            _(o00, a6AB);
            _(r, o00);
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
                g = '$gwx15_XC_7';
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
    $gwx15_XC_7();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/chatAutoReplyCommonProblem/chatAutoReplyCommonProblem.wxml'] = [
        $gwx15_XC_7,
        './packageOther/pages/chatAutoReplyCommonProblem/chatAutoReplyCommonProblem.wxml'
    ];
} else {
    __wxAppCode__['packageOther/pages/chatAutoReplyCommonProblem/chatAutoReplyCommonProblem.wxml'] = $gwx15_XC_7(
        './packageOther/pages/chatAutoReplyCommonProblem/chatAutoReplyCommonProblem.wxml'
    );
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageOther/pages/chatAutoReplyCommonProblem/chatAutoReplyCommonProblem.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'fi-{padding-bottom:',
            [0, 200],
            '}\n.',
            [1],
            'fi- .',
            [1],
            'bxr{background:#fff}\n.',
            [1],
            'fi- .',
            [1],
            'bxr .',
            [1],
            'fja{border-bottom:1px solid rgba(0,0,0,.03);display:flex}\n.',
            [1],
            'fi- .',
            [1],
            'bxr .',
            [1],
            'fja .',
            [1],
            'left{display:flex;flex-grow:1;padding:',
            [0, 32],
            ' 0 ',
            [0, 32],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'fi- .',
            [1],
            'bxr .',
            [1],
            'fja .',
            [1],
            'left .',
            [1],
            'fjb{margin-left:',
            [0, 18],
            '}\n.',
            [1],
            'fi- .',
            [1],
            'bxr .',
            [1],
            'fja .',
            [1],
            'left .',
            [1],
            'fjb .',
            [1],
            'bxs{color:#151516;font-size:',
            [0, 30],
            '}\n.',
            [1],
            'fi- .',
            [1],
            'bxr .',
            [1],
            'fja .',
            [1],
            'left .',
            [1],
            'fjb .',
            [1],
            'fjc{color:#58595b;font-size:',
            [0, 28],
            ';margin-top:',
            [0, 24],
            ';white-space:pre-wrap}\n.',
            [1],
            'fi- .',
            [1],
            'bxr .',
            [1],
            'fja .',
            [1],
            'ak4{color:#9c9c9c;font-size:',
            [0, 30],
            ';padding:',
            [0, 32],
            ' ',
            [0, 32],
            ' ',
            [0, 32],
            ' 0;white-space:nowrap}\n.',
            [1],
            'fi- .',
            [1],
            'fjd{background-color:#fff;display:flex;padding:',
            [0, 18],
            ' ',
            [0, 32],
            '}\n.',
            [1],
            'fi- .',
            [1],
            'fjd .',
            [1],
            'ax2{align-items:center;border:1px solid var(--theme-color-green,#07c160);border-radius:',
            [0, 6],
            ';display:flex;height:',
            [0, 60],
            ';justify-content:center;padding:0 ',
            [0, 16],
            '}\n.',
            [1],
            'fi- .',
            [1],
            'd21{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/9d45.png.slim.png");background-repeat:no-repeat;background-size:contain;height:',
            [0, 24],
            ';margin-right:',
            [0, 8],
            ';width:',
            [0, 24],
            '}\n.',
            [1],
            'fi- .',
            [1],
            'c2o{color:var(--theme-color-green,#07c160);font-size:',
            [0, 28],
            ';line-height:',
            [0, 28],
            '}\n.',
            [1],
            'fi- .',
            [1],
            'hk{background:#fff;bottom:0;left:0;padding:',
            [0, 24],
            ';position:fixed}\n.',
            [1],
            'fi- .',
            [1],
            'hk .',
            [1],
            'lf{align-items:center;background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;display:flex;font-size:',
            [0, 34],
            ';height:',
            [0, 90],
            ';justify-content:center;line-height:',
            [0, 34],
            ';width:',
            [0, 702],
            '}\n'
        ],
        undefined,
        {
            path: './packageOther/pages/chatAutoReplyCommonProblem/chatAutoReplyCommonProblem.wxss'
        }
    );
}
