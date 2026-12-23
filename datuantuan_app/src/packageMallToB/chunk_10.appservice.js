$gwx16_XC_2 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx16_XC_2 || [];
        function gz$gwx16_XC_2_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '店铺分享设置']);
                Z([3, 'a2d']);
                Z([3, 'addThumbnail']);
                Z([3, 'deleteThumbnail']);
                Z([3, 'handleGalleryUrlChange']);
                Z([[7], [3, 'imageList']]);
                Z([1, 24]);
                Z([3, 'dtf']);
                Z([1, 212]);
                Z(z[9]);
                Z([[7], [3, 'MAX_IMG_NUM']]);
                Z([[7], [3, 'showPreviewImg']]);
                Z([1, false]);
                Z([3, 'fgc']);
                Z([3, 'widthFix']);
                Z([3, 'wx/0b0f']);
                Z([3, 'fgd']);
                Z(z[15]);
                Z([3, '630']);
                Z([[7], [3, 'previewImgUrl']]);
                Z([3, 'fge']);
            })(__WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1);
            return __WXML_GLOBAL__.ops_cached.$gwx16_XC_2_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx16_XC_2 = z;
        __WXML_GLOBAL__.ops_init.$gwx16_XC_2 = true;
        var x = ['./packageMallToB/pages/mallShare/mallShare.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx16_XC_2_1();
            var oDF = _n('r');
            _rz(z, oDF, 'style', 0, e, s, gg);
            var oFF = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oDF, oFF);
            var fGF = _n('v');
            _rz(z, fGF, 'class', 2, e, s, gg);
            var cHF = _mz(
                z,
                'ee',
                [
                    'bind:addImage',
                    3,
                    'bind:deleteGallery',
                    1,
                    'bind:onGalleryUrlChange',
                    2,
                    'galleryUrl',
                    3,
                    'grap',
                    4,
                    'itemClass',
                    5,
                    'itemHeight',
                    6,
                    'itemWidth',
                    7,
                    'length',
                    8
                ],
                [],
                e,
                s,
                gg
            );
            _(fGF, cHF);
            var hIF = _n('t');
            _(fGF, hIF);
            var oJF = _n('t');
            _(fGF, oJF);
            _(oDF, fGF);
            var xEF = _v();
            _(oDF, xEF);
            if (_oz(z, 12, e, s, gg)) {
                xEF.wxVkey = 1;
                var cKF = _n('c');
                _rz(z, cKF, 'showClose', 13, e, s, gg);
                var oLF = _n('v');
                _rz(z, oLF, 'class', 14, e, s, gg);
                var lMF = _mz(z, 'a', ['mode', 15, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(oLF, lMF);
                var aNF = _mz(z, 'a', ['mode', 18, 'resizeWidth', 1, 'src', 2, 'vClass', 3], [], e, s, gg);
                _(oLF, aNF);
                _(cKF, oLF);
                _(xEF, cKF);
            }
            xEF.wxXCkey = 1;
            xEF.wxXCkey = 3;
            _(r, oDF);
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
                g = '$gwx16_XC_2';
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
    $gwx16_XC_2();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageMallToB/pages/mallShare/mallShare.wxml'] = [$gwx16_XC_2, './packageMallToB/pages/mallShare/mallShare.wxml'];
} else {
    __wxAppCode__['packageMallToB/pages/mallShare/mallShare.wxml'] = $gwx16_XC_2('./packageMallToB/pages/mallShare/mallShare.wxml');
}
__wxRoute = 'packageMallToB/pages/mallShare/mallShare';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageMallToB/pages/mallShare/mallShare.js';
define(
    'packageMallToB/pages/mallShare/mallShare.js',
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
        var a = require('../../c');
        (0, e.f_)({
            behaviors: [e.s],
            pageProperties: a.g,
            data: {
                shareText: '',
                maxlength: 25,
                imageList: [],
                MAX_IMG_NUM: 6,
                showPreviewImg: false,
                previewImgUrl: '',
                shopName: ''
            },
            methods: {
                onSign() {
                    (0, e.i)();
                    this.$baseRequest({
                        url: '/api/ktt_shop/shop_share/query_share_info',
                        $c: true,
                        data: {
                            activity_no: this.$query.collection_activity_no
                        }
                    })
                        .then((a) => {
                            var {
                                result: {
                                    shopBasicInfo: { shopName: i },
                                    shopShareInfo: { shareDescription: t, imageList: s }
                                }
                            } = a;
                            this.s({
                                imageList: s || [],
                                shareText: t,
                                shopName: i
                            });
                            (0, e.j)();
                        })
                        .catch(() => {
                            (0, e.j)(true);
                        });
                },
                handleGalleryUrlChange(a) {
                    var { galleryUrl: i } = (0, e.g)(a);
                    this.s({
                        imageList: i
                    });
                },
                deleteThumbnail(a) {
                    var { imageList: i = [] } = this;
                    var { index: t } = (0, e.g)(a);
                    i.splice(t, 1);
                    this.s({
                        imageList: i
                    });
                },
                addThumbnail() {
                    var { imageList: a } = this;
                    (0, e.as)({
                        count: 6 - a.length,
                        sizeType: ['original', 'compressed'],
                        sourceType: ['album', 'camera']
                    })
                        .then((i) =>
                            (0, e.ff)({
                                images: i,
                                anti: true,
                                onSizeChange: (e) => {
                                    var i = {
                                        imageList: [...a, ...e]
                                    };
                                    this.s(i);
                                }
                            })
                        )
                        .catch(e.e);
                },
                save() {
                    var { imageList: e, shareText: a } = this;
                    return this.$baseRequest({
                        url: '/api/ktt_shop/shop_share/edit_share',
                        data: {
                            activity_no: this.$query.collection_activity_no,
                            shop_share_description: a,
                            image_url_list: e.map((e) => {
                                var { url: a } = e;
                                return a;
                            })
                        }
                    });
                },
                handleConfirm() {
                    (0, e.i)();
                    this.save()
                        .then(() => {
                            (0, e.j)();
                            (0, e.dy)();
                        })
                        .catch(() => {
                            (0, e.j)(true);
                        });
                },
                handlePreview() {
                    var that = this;
                    (0, e.i)();
                    this.save()
                        .then(
                            (0, e._)(function () {
                                return (0, e.f)(
                                    that
                                        .$generalShareTicket(
                                            {
                                                data: {
                                                    shareScene: 31,
                                                    collectionActivityNo: that.$query.collection_activity_no
                                                }
                                            },
                                            false
                                        )
                                        .catch(e.e),
                                    function (i) {
                                        var { result: { imageUrl: t = '' } = {} } = i || {};
                                        if (t) {
                                            that.s({
                                                showPreviewImg: true,
                                                previewImgUrl: t
                                            });
                                        }
                                        (0, e.j)();
                                    }
                                );
                            })
                        )
                        .catch(() => {
                            (0, e.j)(true);
                        });
                },
                Pl() {
                    this.s({
                        showPreviewImg: false
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageMallToB/pages/mallShare/mallShare.js'
    }
);
require('./packageMallToB/pages/mallShare/mallShare.js');
