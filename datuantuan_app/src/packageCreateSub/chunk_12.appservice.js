$gwx11_XC_4 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx11_XC_4 || [];
        function gz$gwx11_XC_4_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx11_XC_4_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx11_XC_4_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx11_XC_4_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '添加素材']);
                Z([3, 'item']);
                Z([[7], [3, 'images']]);
                Z([3, 'widthFix']);
                Z([[7], [3, 'item']]);
                Z([3, 'a4j']);
                Z([[7], [3, 'collectionActivityNo']]);
                Z([3, 'handleConfirm']);
                Z([3, '7121954']);
                Z([3, '立即添加精选素材']);
                Z([3, 'confirm']);
            })(__WXML_GLOBAL__.ops_cached.$gwx11_XC_4_1);
            return __WXML_GLOBAL__.ops_cached.$gwx11_XC_4_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx11_XC_4 = z;
        __WXML_GLOBAL__.ops_init.$gwx11_XC_4 = true;
        var x = ['./packageCreateSub/pages/addActivityFeaturedMaterialGuide/addActivityFeaturedMaterialGuide.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx11_XC_4_1();
            var o2C = _n('r');
            _rz(z, o2C, 'style', 0, e, s, gg);
            var o4C = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o2C, o4C);
            var f5C = _v();
            _(o2C, f5C);
            var c6C = function (o8C, h7C, c9C, gg) {
                var lAD = _mz(z, 'a', ['mode', 4, 'src', 1, 'vClass', 2], [], o8C, h7C, gg);
                _(c9C, lAD);
                return c9C;
            };
            f5C.wxXCkey = 4;
            _2z(z, 3, c6C, e, s, gg, f5C, 'item', 'index', '');
            var x3C = _v();
            _(o2C, x3C);
            if (_oz(z, 7, e, s, gg)) {
                x3C.wxVkey = 1;
                var aBD = _mz(z, 'hw', ['bindconfirm', 8, 'data-log', 1, 'okText', 2, 'type', 3], [], e, s, gg);
                _(x3C, aBD);
            }
            x3C.wxXCkey = 1;
            x3C.wxXCkey = 3;
            _(r, o2C);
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
                g = '$gwx11_XC_4';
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
    $gwx11_XC_4();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreateSub/pages/addActivityFeaturedMaterialGuide/addActivityFeaturedMaterialGuide.wxml'] = [
        $gwx11_XC_4,
        './packageCreateSub/pages/addActivityFeaturedMaterialGuide/addActivityFeaturedMaterialGuide.wxml'
    ];
} else {
    __wxAppCode__['packageCreateSub/pages/addActivityFeaturedMaterialGuide/addActivityFeaturedMaterialGuide.wxml'] = $gwx11_XC_4(
        './packageCreateSub/pages/addActivityFeaturedMaterialGuide/addActivityFeaturedMaterialGuide.wxml'
    );
}
__wxRoute = 'packageCreateSub/pages/addActivityFeaturedMaterialGuide/addActivityFeaturedMaterialGuide';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreateSub/pages/addActivityFeaturedMaterialGuide/addActivityFeaturedMaterialGuide.js';
define(
    'packageCreateSub/pages/addActivityFeaturedMaterialGuide/addActivityFeaturedMaterialGuide.js',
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

        var t = require('../../../c');
        var i = require('../../$/a5');
        var o = require('../../c');
        (0, i.p)({
            mixins: [t.hh, t.gm],
            pageProperties: o.d,
            data: {
                collectionActivityNo: null,
                images: [
                    'https://promotion.pddpic.com/promo/ktt/wx/b54a.png.slim.png',
                    'https://promotion.pddpic.com/promo/ktt/wx/9f4a.png.slim.png',
                    'https://promotion.pddpic.com/promo/ktt/wx/c5fb.png.slim.png'
                ]
            },
            onLoad() {
                var { collection_activity_no: t } = this.$query;
                this.setData({
                    collectionActivityNo: t
                });
                if (t) {
                    this.setCloudStorage({
                        scene: 65,
                        data: 1
                    });
                }
            },
            handleConfirm(i) {
                this.standardLogClick(i);
                var { collection_activity_no: o, init_with_none_material: a } = this.$query;
                (0, t.dz)({
                    url: t.L.addActivityFeaturedMaterial,
                    params: {
                        collection_activity_no: o,
                        init_with_none_material: a || ''
                    }
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreateSub/pages/addActivityFeaturedMaterialGuide/addActivityFeaturedMaterialGuide.js'
    }
);
require('./packageCreateSub/pages/addActivityFeaturedMaterialGuide/addActivityFeaturedMaterialGuide.js');
