$gwx3_XC_60 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_60 || [];
        function gz$gwx3_XC_60_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_60_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_60_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_60_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([1, false]);
                Z([3, 'inner']);
                Z([[7], [3, 'showClose']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'dialogType']],
                    [[6], [[7], [3, 'DIALOG_TYPE']], [3, 'SUPPLY_GROUP_NOTICE']]
                ]);
                Z([3, 'ba6']);
                Z([3, 'att']);
                Z([3, 't']);
                Z([3, '供货团长开团通知服务升级']);
                Z([3, 'dl']);
                Z([3, ' 开团必通知，推送频次自定义']);
                Z([3, 'vm']);
                Z([3, 'btn']);
                Z([3, '我要升级']);
                Z([
                    [2, '==='],
                    [[7], [3, 'dialogType']],
                    [[6], [[7], [3, 'DIALOG_TYPE']], [3, 'SUBSCRIBE_GUIDE']]
                ]);
                Z([3, 'ba7']);
                Z(z[7]);
                Z([3, '服务升级教程']);
                Z([3, 'ba8']);
                Z([3, 'aspectFill']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/eb46.gif']]]);
                Z([3, 's-']);
                Z([3, 'vn']);
                Z([3, 'btn ba9']);
                Z([3, '下次再说']);
                Z([3, 'handleContinue']);
                Z([3, 'btn ba_']);
                Z([3, '继续']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_60_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_60_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_60 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_60 = true;
        var x = ['./mainAsy/a/ck.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_60_1();
            var eDJB = _mz(z, 'c', ['bind:close', 0, 'canBgClose', 1, 'closeType', 1, 'showClose', 2], [], e, s, gg);
            var bEJB = _v();
            _(eDJB, bEJB);
            if (_oz(z, 4, e, s, gg)) {
                bEJB.wxVkey = 1;
                var oFJB = _n('v');
                _rz(z, oFJB, 'class', 5, e, s, gg);
                var xGJB = _n('v');
                _rz(z, xGJB, 'class', 6, e, s, gg);
                _(oFJB, xGJB);
                var oHJB = _n('v');
                _rz(z, oHJB, 'class', 7, e, s, gg);
                var fIJB = _oz(z, 8, e, s, gg);
                _(oHJB, fIJB);
                _(oFJB, oHJB);
                var cJJB = _n('v');
                _rz(z, cJJB, 'class', 9, e, s, gg);
                var hKJB = _oz(z, 10, e, s, gg);
                _(cJJB, hKJB);
                _(oFJB, cJJB);
                var oLJB = _mz(z, 'v', ['bindtap', 11, 'class', 1], [], e, s, gg);
                var cMJB = _oz(z, 13, e, s, gg);
                _(oLJB, cMJB);
                _(oFJB, oLJB);
                _(bEJB, oFJB);
            } else if (_oz(z, 14, e, s, gg)) {
                bEJB.wxVkey = 2;
                var oNJB = _n('v');
                _rz(z, oNJB, 'class', 15, e, s, gg);
                var lOJB = _n('v');
                _rz(z, lOJB, 'class', 16, e, s, gg);
                var aPJB = _oz(z, 17, e, s, gg);
                _(lOJB, aPJB);
                _(oNJB, lOJB);
                var tQJB = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 18, 'mode', 1, 'src', 2], [], e, s, gg);
                _(oNJB, tQJB);
                var eRJB = _n('v');
                _rz(z, eRJB, 'class', 21, e, s, gg);
                var bSJB = _mz(z, 'v', ['bindtap', 22, 'class', 1], [], e, s, gg);
                var oTJB = _oz(z, 24, e, s, gg);
                _(bSJB, oTJB);
                _(eRJB, bSJB);
                var xUJB = _mz(z, 'v', ['bindtap', 25, 'class', 1], [], e, s, gg);
                var oVJB = _oz(z, 27, e, s, gg);
                _(xUJB, oVJB);
                _(eRJB, xUJB);
                _(oNJB, eRJB);
                _(bEJB, oNJB);
            }
            bEJB.wxXCkey = 1;
            bEJB.wxXCkey = 3;
            _(r, eDJB);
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
                g = '$gwx3_XC_60';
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
    $gwx3_XC_60();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/ck.wxml'] = [$gwx3_XC_60, './mainAsy/a/ck.wxml'];
} else {
    __wxAppCode__['mainAsy/a/ck.wxml'] = $gwx3_XC_60('./mainAsy/a/ck.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['mainAsy/a/ck.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'ba6{align-items:center;background-color:#fff;border-radius:8px;display:flex;flex-direction:column;line-height:1;padding-bottom:',
            [0, 40],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'ba6 .',
            [1],
            'att{background-image:url("https://promotion.pddpic.com/promo/ktt/wx/92f9.png.slim.png");background-position:50%;background-repeat:no-repeat;background-size:contain;height:',
            [0, 282],
            ';margin-bottom:',
            [0, 54],
            ';width:',
            [0, 580],
            '}\n.',
            [1],
            'ba6 .',
            [1],
            't{color:#151516;font-size:',
            [0, 38],
            ';font-weight:700;margin-bottom:',
            [0, 24],
            '}\n.',
            [1],
            'ba6 .',
            [1],
            'dl{color:#9c9c9c;font-size:',
            [0, 28],
            ';font-weight:400;margin-bottom:',
            [0, 56],
            '}\n.',
            [1],
            'ba6 .',
            [1],
            'btn{background-color:#07c160;border-radius:4px;color:#fff;height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center;width:',
            [0, 500],
            '}\n.',
            [1],
            'ba7{width:',
            [0, 588],
            '}\n.',
            [1],
            'ba7 .',
            [1],
            't{color:#fff;font-size:',
            [0, 32],
            ';font-weight:500;line-height:1;margin-bottom:',
            [0, 32],
            ';text-align:center}\n.',
            [1],
            'ba7 .',
            [1],
            'ba8{height:',
            [0, 360],
            ';margin-bottom:',
            [0, 40],
            ';width:',
            [0, 588],
            '}\n.',
            [1],
            'ba7 .',
            [1],
            's-{display:flex;justify-content:space-between}\n.',
            [1],
            'ba7 .',
            [1],
            's- .',
            [1],
            'btn{border-radius:4px;height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center;width:',
            [0, 282],
            '}\n.',
            [1],
            'ba7 .',
            [1],
            's- .',
            [1],
            'btn.',
            [1],
            'ba9{background-color:initial;border:1px solid #07c160;color:#07c160}\n.',
            [1],
            'ba7 .',
            [1],
            's- .',
            [1],
            'btn.',
            [1],
            'ba_{background-color:#07c160;color:#fff}\n'
        ],
        undefined,
        {
            path: './mainAsy/a/ck.wxss'
        }
    );
}
