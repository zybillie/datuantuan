$gwx10_XC_16 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_16 || [];
        function gz$gwx10_XC_16_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_16_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_16_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_16_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '海报自动切图']);
                Z([3, 'b69']);
                Z([3, 'ih']);
                Z([3, 'aspectFill']);
                Z([3, '224']);
                Z([[7], [3, 'posterUrl']]);
                Z([[7], [3, 'segmentUrlList']]);
                Z([3, 'index']);
                Z([3, 'handleSelect']);
                Z([
                    a,
                    [3, 'e9 '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'isSelected']],
                        [1, 'cn5'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'index']]);
                Z([3, 'uz']);
                Z(z[4]);
                Z(z[5]);
                Z([[6], [[7], [3, 'item']], [3, 'url']]);
                Z([[6], [[7], [3, 'item']], [3, 'isSelected']]);
                Z([1, 138]);
                Z([3, 'aya']);
                Z([3, 'handleAllSelect']);
                Z([3, 'b0c']);
                Z([[7], [3, 'isAllSelect']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_16_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_16_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_16 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_16 = true;
        var x = ['./packageCreate/pages/acgPosterSliceImage/acgPosterSliceImage.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_16_1();
            var h14 = _n('r');
            _rz(z, h14, 'style', 0, e, s, gg);
            var o24 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(h14, o24);
            var c34 = _n('v');
            _rz(z, c34, 'class', 2, e, s, gg);
            var o44 = _mz(z, 'g', ['externalClass', 3, 'mode', 1, 'resizeWidth', 2, 'src', 3], [], e, s, gg);
            _(c34, o44);
            var l54 = _v();
            _(c34, l54);
            var a64 = function (e84, t74, b94, gg) {
                var xA5 = _mz(z, 'v', ['bindtap', 9, 'class', 1, 'data-index', 2], [], e84, t74, gg);
                var oB5 = _mz(z, 'g', ['externalClass', 12, 'mode', 1, 'resizeWidth', 2, 'src', 3], [], e84, t74, gg);
                _(xA5, oB5);
                var fC5 = _n('m');
                _rz(z, fC5, 'select', 16, e84, t74, gg);
                _(xA5, fC5);
                _(b94, xA5);
                return b94;
            };
            l54.wxXCkey = 4;
            _2z(z, 7, a64, e, s, gg, l54, 'item', 'index', 'index');
            var cD5 = _n('t');
            _rz(z, cD5, 'deltaHeight', 17, e, s, gg);
            _(c34, cD5);
            var hE5 = _n('v');
            _rz(z, hE5, 'class', 18, e, s, gg);
            var oF5 = _mz(z, 'v', ['bindtap', 19, 'class', 1], [], e, s, gg);
            var cG5 = _n('m');
            _rz(z, cG5, 'select', 21, e, s, gg);
            _(oF5, cG5);
            _(hE5, oF5);
            var oH5 = _n('t');
            _(hE5, oH5);
            _(c34, hE5);
            _(h14, c34);
            _(r, h14);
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
                g = '$gwx10_XC_16';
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
    $gwx10_XC_16();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/acgPosterSliceImage/acgPosterSliceImage.wxml'] = [$gwx10_XC_16, './packageCreate/pages/acgPosterSliceImage/acgPosterSliceImage.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/acgPosterSliceImage/acgPosterSliceImage.wxml'] = $gwx10_XC_16('./packageCreate/pages/acgPosterSliceImage/acgPosterSliceImage.wxml');
}
__wxRoute = 'packageCreate/pages/acgPosterSliceImage/acgPosterSliceImage';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/acgPosterSliceImage/acgPosterSliceImage.js';
define(
    'packageCreate/pages/acgPosterSliceImage/acgPosterSliceImage.js',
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
        var t = require('../../c');
        (0, e.f_)({
            pageProperties: t.j,
            behaviors: [],
            initProperties: {},
            data: {
                segmentUrlList: [],
                posterUrl: '',
                isAllSelect: false,
                selectNum: 0,
                canAddCount: 0,
                segmentType: 1,
                SEGM_TYPE: {
                    square: 1,
                    circle: 2
                }
            },
            methods: {
                onSign() {
                    this.$eventChannel.on(364, (e) => {
                        var { posterUrl: t, canAddCount: s } = e;
                        this.s({
                            posterUrl: t,
                            canAddCount: s
                        });
                        this.FO();
                    });
                },
                FO: (0, e._)(function () {
                    var that = this;
                    var { posterUrl: s, canAddCount: l, segmentType: i } = that;
                    that.$showLoading();
                    return (0, e.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_group/acg/image/poster_segment',
                                $c: true,
                                data: {
                                    poster_url: s,
                                    segment_type: i
                                }
                            })
                            .catch(e.e),
                        function (e) {
                            that.$hideLoading();
                            if (null == e ? void 0 : e.result) {
                                var { segmentUrlList: s } = e.result;
                                var i = l >= s.length;
                                that.s({
                                    segmentUrlList: (s || []).map((e) => ({
                                        url: e,
                                        isSelected: i
                                    })),
                                    isAllSelect: i,
                                    selectNum: i ? s.length : 0
                                });
                            }
                        }
                    );
                }),
                handleChange(t) {
                    var { type: s } = (0, e.g)(t);
                    var { segmentType: l } = this;
                    if (s !== l) {
                        this.s({
                            segmentType: s
                        });
                        this.FO();
                    }
                },
                handlePreview(t) {
                    var { index: s } = (0, e.g)(t);
                    var { segmentUrlList: l } = this;
                    var i = l.map((e) => e.url);
                    e.w.previewImage({
                        current: i[s],
                        urls: i
                    });
                },
                handleSelect(t) {
                    var { index: s } = (0, e.g)(t);
                    var { segmentUrlList: l, canAddCount: i, selectNum: n } = this;
                    var { isSelected: r } = l[s];
                    if (!r && n >= i) {
                        this.$showToast({
                            title: '最多可添加' + i + '个角色'
                        });
                    } else {
                        l[s].isSelected = !r;
                        var a = l.filter((e) => e.isSelected).length;
                        this.s({
                            selectNum: a,
                            segmentUrlList: l,
                            isAllSelect: l.length === a
                        });
                    }
                },
                handleAllSelect() {
                    var { segmentUrlList: e, isAllSelect: t, canAddCount: s } = this;
                    e.length > s && !t
                        ? this.$showToast({
                              title: '最多可添加' + s + '个角色'
                          })
                        : (e.forEach((e) => {
                              e.isSelected = !t;
                          }),
                          this.s({
                              selectNum: t ? 0 : e.length,
                              segmentUrlList: e,
                              isAllSelect: !t
                          }));
                },
                handleConfirm() {
                    var { segmentUrlList: t, selectNum: s, canAddCount: l } = this;
                    s
                        ? s > l
                            ? this.$showToast({
                                  title: '最多可添加' + l + '个角色'
                              })
                            : (this.$eventChannel.emitPromise(365, {
                                  imgUrls: t.filter((e) => e.isSelected)
                              }),
                              (0, e.dy)())
                        : this.$showToast({
                              title: '请选择图片'
                          });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/acgPosterSliceImage/acgPosterSliceImage.js'
    }
);
require('./packageCreate/pages/acgPosterSliceImage/acgPosterSliceImage.js');
