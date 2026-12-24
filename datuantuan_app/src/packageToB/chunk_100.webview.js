$gwx7_XC_3 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_3 || [];
        function gz$gwx7_XC_3_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '团购分类设置']);
                Z([3, 'gvf']);
                Z([3, 'd5x']);
                Z([3, 'brf']);
                Z([3, '选择分类样式']);
                Z([3, 'eb2']);
                Z([3, 'handleRadioCheck']);
                Z([3, 'bre']);
                Z([1, 1]);
                Z([3, 'gvg']);
                Z([
                    a,
                    [3, 'gvh '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'orientaion']],
                            [1, 1]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z([3, 'setting-preview']);
                Z([3, 'att']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/bcbb']]]);
                Z(z[7]);
                Z(z[8]);
                Z([1, 0]);
                Z(z[10]);
                Z([
                    a,
                    z[11][1],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'orientaion']],
                            [1, 0]
                        ],
                        [1, 'lz'],
                        [1, '']
                    ]
                ]);
                Z(z[12]);
                Z(z[13]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/19eb']]]);
                Z([3, 'gvi']);
                Z([3, '*当团购内分类数量超过5个，侧边栏分类设置生效。']);
                Z([[7], [3, 'isAcgCapt']]);
                Z([3, '拼谷团购该设置不生效']);
                Z([3, 'bjr']);
                Z([3, 'submit']);
                Z([3, 'lf']);
                Z([3, '确认']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_3_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_3 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_3 = true;
        var x = ['./packageToB/pages/setClassOriente/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_3_1();
            var oT1 = _n('r');
            _rz(z, oT1, 'style', 0, e, s, gg);
            var fU1 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oT1, fU1);
            var cV1 = _n('v');
            _rz(z, cV1, 'class', 2, e, s, gg);
            var hW1 = _n('v');
            _rz(z, hW1, 'class', 3, e, s, gg);
            var oX1 = _n('v');
            _rz(z, oX1, 'class', 4, e, s, gg);
            var cY1 = _oz(z, 5, e, s, gg);
            _(oX1, cY1);
            _(hW1, oX1);
            var oZ1 = _n('v');
            _rz(z, oZ1, 'class', 6, e, s, gg);
            var l11 = _mz(z, 'v', ['bind:tap', 7, 'class', 1, 'data-type', 2], [], e, s, gg);
            var a21 = _n('v');
            _rz(z, a21, 'class', 10, e, s, gg);
            var t31 = _n('v');
            _rz(z, t31, 'class', 11, e, s, gg);
            _(a21, t31);
            _(l11, a21);
            var e41 = _n('v');
            _rz(z, e41, 'class', 12, e, s, gg);
            var b51 = _mz(z, 'g', ['externalClass', 13, 'src', 1], [], e, s, gg);
            _(e41, b51);
            _(l11, e41);
            _(oZ1, l11);
            var o61 = _mz(z, 'v', ['bind:tap', 15, 'class', 1, 'data-type', 2], [], e, s, gg);
            var x71 = _n('v');
            _rz(z, x71, 'class', 18, e, s, gg);
            var o81 = _n('v');
            _rz(z, o81, 'class', 19, e, s, gg);
            _(x71, o81);
            _(o61, x71);
            var f91 = _n('v');
            _rz(z, f91, 'class', 20, e, s, gg);
            var c01 = _mz(z, 'g', ['externalClass', 21, 'src', 1], [], e, s, gg);
            _(f91, c01);
            _(o61, f91);
            _(oZ1, o61);
            _(hW1, oZ1);
            var hA2 = _n('v');
            _rz(z, hA2, 'class', 23, e, s, gg);
            var cC2 = _oz(z, 24, e, s, gg);
            _(hA2, cC2);
            var oB2 = _v();
            _(hA2, oB2);
            if (_oz(z, 25, e, s, gg)) {
                oB2.wxVkey = 1;
                var oD2 = _oz(z, 26, e, s, gg);
                _(oB2, oD2);
            }
            oB2.wxXCkey = 1;
            _(hW1, hA2);
            _(cV1, hW1);
            var lE2 = _n('v');
            _rz(z, lE2, 'class', 27, e, s, gg);
            var aF2 = _mz(z, 'v', ['bind:tap', 28, 'class', 1], [], e, s, gg);
            var tG2 = _oz(z, 30, e, s, gg);
            _(aF2, tG2);
            _(lE2, aF2);
            _(cV1, lE2);
            _(oT1, cV1);
            _(r, oT1);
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
                g = '$gwx7_XC_3';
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
    $gwx7_XC_3();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/setClassOriente/index.wxml'] = [$gwx7_XC_3, './packageToB/pages/setClassOriente/index.wxml'];
} else {
    __wxAppCode__['packageToB/pages/setClassOriente/index.wxml'] = $gwx7_XC_3('./packageToB/pages/setClassOriente/index.wxml');
}
var noCss = typeof __vd_version_info__ !== 'undefined' && __vd_version_info__.noCss === true;
if (!noCss) {
    __wxAppCode__['packageToB/pages/setClassOriente/index.wxss'] = setCssToHead(
        [
            '.',
            [1],
            'gvf,body{background-color:#fff}\n.',
            [1],
            'gvf{box-sizing:border-box;overflow:hidden}\n.',
            [1],
            'gvf .',
            [1],
            'd5x .',
            [1],
            'brf{color:#151516;font-family:PingFangSC-Medium,PingFang SC;font-size:',
            [0, 30],
            ';font-weight:500;line-height:',
            [0, 30],
            ';padding:',
            [0, 32],
            ' ',
            [0, 40],
            ' ',
            [0, 32],
            ' ',
            [0, 100],
            '}\n.',
            [1],
            'gvf .',
            [1],
            'd5x .',
            [1],
            'eb2 .',
            [1],
            'bre{display:flex}\n.',
            [1],
            'gvf .',
            [1],
            'd5x .',
            [1],
            'eb2 .',
            [1],
            'bre .',
            [1],
            'gvg{align-items:center;display:flex;justify-content:space-around;width:',
            [0, 100],
            '}\n.',
            [1],
            'gvf .',
            [1],
            'd5x .',
            [1],
            'eb2 .',
            [1],
            'bre .',
            [1],
            'gvg .',
            [1],
            'gvh{border:',
            [0, 2],
            ' solid rgba(0,0,0,.16);border-radius:50%;height:',
            [0, 36],
            ';position:relative;width:',
            [0, 36],
            '}\n.',
            [1],
            'gvf .',
            [1],
            'd5x .',
            [1],
            'eb2 .',
            [1],
            'bre .',
            [1],
            'gvg .',
            [1],
            'gvh.',
            [1],
            'lz{background-color:var(--theme-color-green,#07c160);border:none}\n.',
            [1],
            'gvf .',
            [1],
            'd5x .',
            [1],
            'eb2 .',
            [1],
            'bre .',
            [1],
            'gvg .',
            [1],
            'gvh.',
            [1],
            'lz::before{background:transparent;border:',
            [0, 4],
            ' solid #fff;border-right:none;border-top:none;content:"";height:',
            [0, 6],
            ';left:',
            [0, 10],
            ';position:absolute;top:',
            [0, 12],
            ';transform:rotate(-45deg);width:',
            [0, 14],
            '}\n.',
            [1],
            'gvf .',
            [1],
            'd5x .',
            [1],
            'eb2 .',
            [1],
            'bre .',
            [1],
            'att{display:block;height:',
            [0, 388],
            ';width:',
            [0, 610],
            '}\n.',
            [1],
            'gvf .',
            [1],
            'd5x .',
            [1],
            'eb2 .',
            [1],
            'bre + .',
            [1],
            'bre{margin-top:',
            [0, 60],
            '}\n.',
            [1],
            'gvf .',
            [1],
            'd5x .',
            [1],
            'gvi{color:#9c9c9c;font-family:PingFangSC-Regular,PingFang SC;font-size:',
            [0, 26],
            ';font-weight:400;line-height:',
            [0, 26],
            ';padding:',
            [0, 24],
            ' ',
            [0, 40],
            ' ',
            [0, 24],
            ' ',
            [0, 100],
            '}\n.',
            [1],
            'gvf .',
            [1],
            'bjr{bottom:0;padding:',
            [0, 24],
            ' ',
            [0, 24],
            ' calc(',
            [0, 24],
            ' + env(safe-area-inset-bottom));position:fixed;width:100%}\n.',
            [1],
            'gvf .',
            [1],
            'bjr .',
            [1],
            'lf{background:var(--theme-color-green,#07c160);border-radius:',
            [0, 8],
            ';color:#fff;font-family:PingFangSC-Regular,PingFang SC;font-size:',
            [0, 34],
            ';font-weight:400;height:',
            [0, 90],
            ';line-height:',
            [0, 90],
            ';text-align:center}\n'
        ],
        'Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./packageToB/pages/setClassOriente/index.wxss:1:6)',
        {
            path: './packageToB/pages/setClassOriente/index.wxss'
        }
    );
}
