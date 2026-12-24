$gwx16_XC_4 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx16_XC_4 || [];
        function gz$gwx16_XC_4_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '模板预览']);
                Z([3, 'e6']);
                Z([a, [3, 'margin-top: '], [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeight']], [3, 'px']]);
                Z([3, 'widthFix']);
                Z([[7], [3, 'previewImg']]);
                Z([3, 'e_']);
                Z([1, 144]);
            })(__WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1);
            return __WXML_GLOBAL__.ops_cached.$gwx16_XC_4_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx16_XC_4 = z;
        __WXML_GLOBAL__.ops_init.$gwx16_XC_4 = true;
        var x = ['./packageMallToB/pages/styleTemplatePreview/styleTemplatePreview.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx16_XC_4_1();
            var x7F = _n('r');
            _rz(z, x7F, 'style', 0, e, s, gg);
            var o8F = _n('el');
            _rz(z, o8F, 'title', 1, e, s, gg);
            _(x7F, o8F);
            var f9F = _mz(z, 'v', ['class', 2, 'style', 1], [], e, s, gg);
            var c0F = _mz(z, 'a', ['mode', 4, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(f9F, c0F);
            var hAG = _n('t');
            _rz(z, hAG, 'deltaHeight', 7, e, s, gg);
            _(f9F, hAG);
            _(x7F, f9F);
            var oBG = _n('t');
            _(x7F, oBG);
            _(r, x7F);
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
            return function (env, dd, global) {
                $gwxc = 0;
                var root = {
                    tag: 'wx-page'
                };
                root.children = [];
                g = '$gwx16_XC_4';
                var main = e_[path].f;
                if (typeof global === 'undefined') {
                    global = {};
                }
                global.f = $gdc(f_[path], '', 1);
                try {
                    main(env, {}, root, global);
                    _tsd(root);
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
    $gwx16_XC_4();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMallToB/pages/styleTemplatePreview/styleTemplatePreview.wxml'] = [$gwx16_XC_4, './packageMallToB/pages/styleTemplatePreview/styleTemplatePreview.wxml'];
} else {
    __wxAppCode__['packageMallToB/pages/styleTemplatePreview/styleTemplatePreview.wxml'] = $gwx16_XC_4('./packageMallToB/pages/styleTemplatePreview/styleTemplatePreview.wxml');
}
__wxRoute = 'packageMallToB/pages/styleTemplatePreview/styleTemplatePreview';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageMallToB/pages/styleTemplatePreview/styleTemplatePreview.js';
define(
    'packageMallToB/pages/styleTemplatePreview/styleTemplatePreview.js',
    function (
        require,
        module,
        exports,
        window,
        document,
        frames,
        self,
        location,
        navigator,
        localStorage,
        history,
        Caches,
        screen,
        alert,
        confirm,
        prompt,
        XMLHttpRequest,
        WebSocket,
        Reporter,
        webkit,
        WeixinJSCore
    ) {
        'use strict';

        var e = require('../../../c');
        var t = require('../../$/g8');
        var a = require('../../c');
        (0, e.f_)({
            behaviors: [e.Z],
            pageProperties: a.k,
            data: {
                styleTemplateType: t.S.DEFAULT,
                previewImg: '',
                disabled: 1
            },
            methods: {
                onSign() {
                    var { style_template_type: e, preview_img: t, disabled: a } = this.$query;
                    this.s({
                        styleTemplateType: parseInt(e, 10),
                        disabled: parseInt(a, 10),
                        previewImg: t
                    });
                },
                handleSubmit: (0, e._)(function () {
                    var that = this;
                    var { style_template_type: i, collection_activity_no: r } = that.$query;
                    var { disabled: s } = that;
                    if (!s) {
                        that.$click({
                            page_el_sn: 7632088,
                            extParams: {
                                style_template_type: i
                            }
                        });
                        var l = parseInt(i, 10);
                        return (0, e.a8)(
                            (0, a.u)({
                                activityNo: r,
                                styleTemplateType: l
                            })
                                .then(
                                    (0, e._)(function (a) {
                                        return (0, e.D)(function () {
                                            if (a.modifyResult) {
                                                return (0, e.f)(
                                                    (0, e.aj)({
                                                        title: '设置成功'
                                                    }),
                                                    function () {
                                                        e.J.trigger(4, {
                                                            styleTemplateType: l
                                                        });
                                                        (0, e.dy)({
                                                            delta: 2
                                                        });
                                                    }
                                                );
                                            }
                                            that.$showToast({
                                                title: '设置失败'
                                            });
                                        });
                                    })
                                )
                                .catch(e.e)
                        );
                    }
                })
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageMallToB/pages/styleTemplatePreview/styleTemplatePreview.js'
    }
);
require('./packageMallToB/pages/styleTemplatePreview/styleTemplatePreview.js');
