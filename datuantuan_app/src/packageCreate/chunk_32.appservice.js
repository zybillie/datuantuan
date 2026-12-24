$gwx10_XC_26 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_26 || [];
        function gz$gwx10_XC_26_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_26_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_26_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_26_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'isEdit']],
                        [1, '修改'],
                        [1, '新增']
                    ],
                    [3, '门店']
                ]);
                Z([3, 'handleConfirm']);
                Z([3, '确定']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_26_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_26_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_26 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_26 = true;
        var x = ['./packageCreate/pages/addStore/addStore.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_26_1();
            var bMPB = _n('r');
            _rz(z, bMPB, 'style', 0, e, s, gg);
            var oNPB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(bMPB, oNPB);
            var xOPB = _mz(z, 'hw', ['bind:confirm', 2, 'okText', 1], [], e, s, gg);
            _(bMPB, xOPB);
            _(r, bMPB);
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
                g = '$gwx10_XC_26';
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
    $gwx10_XC_26();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/addStore/addStore.wxml'] = [$gwx10_XC_26, './packageCreate/pages/addStore/addStore.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/addStore/addStore.wxml'] = $gwx10_XC_26('./packageCreate/pages/addStore/addStore.wxml');
}
__wxRoute = 'packageCreate/pages/addStore/addStore';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/addStore/addStore.js';
define(
    'packageCreate/pages/addStore/addStore.js',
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

        var e = require('../../../@babel/runtime/a');
        var t = require('../../../@babel/runtime/w');
        var a = require('../../../c');
        var i = require('../../c');
        var r = require('../../$/a5');
        require('../../../n/bh/a');
        (0, r.p)({
            pageProperties: i.at,
            data: {
                isEdit: false,
                storeName: '',
                phoneNo: '',
                provinceName: '',
                cityName: '',
                districtName: '',
                shippingAddress: '',
                lat: '',
                lng: ''
            },
            onLoad() {
                this.setData({
                    isEdit: !this.$query.is_create_new
                });
                this.$eventChannel.on(28, (e) => {
                    var { info: a } = e;
                    this.setData(t({}, a));
                });
            },
            changeValue(t) {
                var { type: i, value: r } = (0, a.gb)(t);
                this.setData(e({}, i, r));
            },
            getNearAddress: (0, a._)(function () {
                var that = this;
                var t = {};
                var { lat: r, lng: n } = that;
                if (r && n) {
                    t = {
                        latitude: +r,
                        longitude: +n
                    };
                }
                return (0, a.f)(a.w.chooseLocation(t), function (t) {
                    var { address: r, latitude: n, longitude: d, name: s } = t;
                    var o = (0, i.ai)(r);
                    return (0, a.f)(
                        (0, i.ah)({
                            lat: n,
                            lng: d
                        }),
                        function (t) {
                            (t = t || o).city || (t.city = t.province);
                            var a = o.district && o.other ? '' + (o.other || '') + (s || '') : r;
                            that.setData({
                                cityName: t.city || '',
                                districtName: t.district || '',
                                provinceName: t.province || '',
                                shippingAddress: a,
                                lat: '' + n,
                                lng: '' + d
                            });
                        }
                    );
                });
            }),
            handleConfirm() {
                var { storeName: e, phoneNo: t, provinceName: i, cityName: r, districtName: n, shippingAddress: d, lat: s, lng: o } = this;
                var c = new a.bN();
                c.add('required', e, '请输入门店名称');
                c.add('maxLength', e, 100, '门店名称长度不能超过100');
                c.add('required', t, '请输入联系电话');
                c.add('telOrMobPhone', t, '请输入正确格式的联系电话');
                c.add('required', i, '请输入门店位置');
                c.add('required', d, '请输入详细地址');
                var h = c.validate();
                h
                    ? this.$showToast({
                          title: h
                      })
                    : (this.$eventChannel.emit(29, {
                          info: {
                              storeName: e,
                              phoneNo: t,
                              provinceName: i,
                              cityName: r,
                              districtName: n,
                              shippingAddress: d,
                              lat: s,
                              lng: o
                          }
                      }),
                      (0, a.dy)());
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/addStore/addStore.js'
    }
);
require('./packageCreate/pages/addStore/addStore.js');
