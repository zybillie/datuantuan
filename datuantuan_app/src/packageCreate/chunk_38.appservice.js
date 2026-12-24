$gwx10_XC_32 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_32 || [];
        function gz$gwx10_XC_32_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_32_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_32_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_32_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([1, false]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_32_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_32_1;
        }
        function gz$gwx10_XC_32_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_32_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_32_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_32_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '编辑图片和描述']);
                Z([3, 'd36']);
                Z([3, 'addImage']);
                Z([3, 'changeImage']);
                Z([3, 'deleteGallery']);
                Z([3, 'handleGalleryUrlChange']);
                Z([3, 'handleUploading']);
                Z([[7], [3, 'canEditGalleryUrl']]);
                Z([[7], [3, 'galleryUrl']]);
                Z([1, 24]);
                Z([1, 10]);
                Z([1, 212]);
                Z(z[12]);
                Z([[7], [3, 'imageMark']]);
                Z(z[12]);
                Z(z[12]);
                Z([3, 'appendVideoByUnique']);
                Z([3, 'changeMediaInfo']);
                Z([3, 'endedVideoByUnique']);
                Z([3, 'handleDeleteVideo']);
                Z([[7], [3, 'canEditVideoList']]);
                Z([[7], [3, 'isPlaying']]);
                Z([[6], [[7], [3, 'videoList']], [1, 0]]);
                Z([1, 2]);
                Z([[9], [[8], 'labels', [[7], [3, 'labels']]], [[8], 'extraClass', [1, 'item-main-line']]]);
                Z([3, 'goodsTagsItem']);
                Z([[7], [3, 'showMarkExplainDialog']]);
                Z([3, 'closeMarkExplainDialog']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_32_2);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_32_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_32 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_32 = true;
        var x = ['./packageCreate/pages/createChainDesc/a/a.wxml', './packageCreate/pages/createChainDesc/createChainDesc.wxml', '../../e/f/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_32_1();
            var e0TB = _mz(z, 'c', ['bindclose', 0, 'showClose', 1], [], e, s, gg);
            _(r, e0TB);
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[1]] = {};
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_32_2();
            var oBUB = _n('r');
            _rz(z, oBUB, 'style', 0, e, s, gg);
            var xCUB = e_[x[1]].i;
            _ai(xCUB, x[2], e_, x[1], 2, 2);
            var fEUB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oBUB, fEUB);
            var cFUB = _n('v');
            _rz(z, cFUB, 'class', 2, e, s, gg);
            var hGUB = _mz(
                z,
                'ee',
                [
                    'bind:addImage',
                    3,
                    'bind:changeImage',
                    1,
                    'bind:deleteGallery',
                    2,
                    'bind:onGalleryUrlChange',
                    3,
                    'bind:onUploading',
                    4,
                    'canEdit',
                    5,
                    'galleryUrl',
                    6,
                    'grap',
                    7,
                    'itemBorderRadius',
                    8,
                    'itemHeight',
                    9,
                    'itemWidth',
                    10,
                    'markInfo',
                    11
                ],
                [],
                e,
                s,
                gg
            );
            _(cFUB, hGUB);
            var oHUB = _mz(
                z,
                'hv',
                [
                    'addHeight',
                    15,
                    'addWidth',
                    1,
                    'bind:add',
                    2,
                    'bind:changeMediaInfo',
                    3,
                    'bind:ended',
                    4,
                    'bind:onDelete',
                    5,
                    'canEdit',
                    6,
                    'isPlaying',
                    7,
                    'itemContent',
                    8,
                    'videoType',
                    9
                ],
                [],
                e,
                s,
                gg
            );
            _(cFUB, oHUB);
            var cIUB = _v();
            _(cFUB, cIUB);
            var oJUB = _oz(z, 26, e, s, gg);
            var lKUB = _gd(x[1], oJUB, e_, d_);
            if (lKUB) {
                var aLUB = _1z(z, 25, e, s, gg) || {};
                var cur_globalf = gg.f;
                cIUB.wxXCkey = 3;
                lKUB(aLUB, aLUB, cIUB, gg);
                gg.f = cur_globalf;
            } else {
                _w(oJUB, x[1], 4, 1444);
            }
            _(oBUB, cFUB);
            var oDUB = _v();
            _(oBUB, oDUB);
            if (_oz(z, 27, e, s, gg)) {
                oDUB.wxVkey = 1;
                var tMUB = _n('mf');
                _rz(z, tMUB, 'bindclose', 28, e, s, gg);
                _(oDUB, tMUB);
            }
            oDUB.wxXCkey = 1;
            oDUB.wxXCkey = 3;
            xCUB.pop();
            _(r, oBUB);
            return r;
        };
        e_[x[1]] = {
            f: m1,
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
                g = '$gwx10_XC_32';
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
    $gwx10_XC_32();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/createChainDesc/a/a.wxml'] = [$gwx10_XC_32, './packageCreate/pages/createChainDesc/a/a.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/createChainDesc/a/a.wxml'] = $gwx10_XC_32('./packageCreate/pages/createChainDesc/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/createChainDesc/createChainDesc.wxml'] = [$gwx10_XC_32, './packageCreate/pages/createChainDesc/createChainDesc.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/createChainDesc/createChainDesc.wxml'] = $gwx10_XC_32('./packageCreate/pages/createChainDesc/createChainDesc.wxml');
}
__wxRoute = 'packageCreate/pages/createChainDesc/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/createChainDesc/a/a.js';
define(
    'packageCreate/pages/createChainDesc/a/a.js',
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

        (0, require('../../../../c').p)({
            p: {},
            d: {},
            lifetimes: {},
            m: {
                handleClose() {
                    this.t('close');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/pages/createChainDesc/a/a.js'
    }
);
require('./packageCreate/pages/createChainDesc/a/a.js');
__wxRoute = 'packageCreate/pages/createChainDesc/createChainDesc';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/createChainDesc/createChainDesc.js';
define(
    'packageCreate/pages/createChainDesc/createChainDesc.js',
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

        var a = require('../../../@babel/runtime/w');
        var e = require('../../../c');
        var t = require('../../$/a5');
        var i = require('../../c');
        (0, t.p)({
            mixins: [e.hm, i.Q],
            pageProperties: i.c5,
            data: {
                goodsDesc: '',
                galleryUrl: [],
                canEditGoodsDesc: true,
                canEditGalleryUrl: true,
                canEditVideoList: true,
                maxlength: i.P,
                videoList: [],
                subActivityType: e.S.NORMAL,
                projectName: '商品',
                GOODS_TAGS_PATH: 'labels',
                labels: [],
                imageMark: null,
                showMarkExplainDialog: false
            },
            onLoad: (0, e._)(function () {
                var that = this;
                that.removeGetEditInfoListener = e.J.listenOnce(127, that.init.bind(that));
                return (0, e.f)();
            }),
            onUnload() {
                if (this.removeGetEditInfoListener) {
                    this.removeGetEditInfoListener();
                }
                e.J.cancel(194);
                e.J.cancel(196);
            },
            init(t) {
                var { galleryUrl: i, subActivityType: l } = t;
                this.setData(
                    a(
                        a({}, t),
                        {},
                        {
                            projectName: l === e.S.SIGN_UP ? '项目' : '商品',
                            galleryUrl: [...i],
                            imageMark: a({}, t.imageMark)
                        }
                    )
                );
            },
            handleSave() {
                setTimeout(() => {
                    var { data: t } = this;
                    e.J.triggerOnce(
                        128,
                        a(
                            a({}, t),
                            {},
                            {
                                galleryUrl: [...t.galleryUrl]
                            }
                        )
                    );
                    (0, e.dy)();
                }, 30);
            },
            onGoodsDescBlur(a) {
                var { value: t } = (0, e.g)(a);
                this.setData({
                    goodsDesc: t
                });
            },
            handleGalleryUrlChange(a) {
                var { galleryUrl: t } = (0, e.g)(a);
                this.setData({
                    galleryUrl: t
                });
            },
            changeImage: (0, e._)(function (a) {
                var that = this;
                var { index: i } = (0, e.g)(a);
                var { galleryUrl: l } = that;
                return (0, e.f)(
                    (0, e.bH)(1, {
                        area: 1048576,
                        anti: true,
                        gifEnable: true
                    }).catch(e.e),
                    function (a) {
                        if ((a = a || []) && a[0]) {
                            l.splice(i, 1, a[0]);
                            var e = l.some((a) => a.showChangeHint);
                            that.setData({
                                galleryUrl: l,
                                showOutChangeHint: e
                            });
                        }
                    }
                );
            }),
            addImage: (0, e._)(function () {
                var that = this;
                var { galleryUrl: t } = that;
                return (0, e.a8)(
                    (0, e.bH)(9 - t.length, {
                        anti: true,
                        area: 1048576,
                        gifEnable: true,
                        onSizeChange: (e) => {
                            var i = [...t, ...e];
                            var l = {
                                galleryUrl: i,
                                showOutChangeHint: i.some((a) => a.showChangeHint)
                            };
                            that.setData(l);
                        }
                    }).catch(e.e)
                );
            }),
            handleDescInput(a) {
                var { value: t } = (0, e.g)(a);
                this.setData({
                    goodsDesc: t
                });
            },
            deleteGallery(a) {
                var { index: t } = (0, e.g)(a);
                var { galleryUrl: i } = this;
                var l = [...i];
                l.splice(t, 1);
                this.setData({
                    galleryUrl: l
                });
            },
            appendVideoByUnique(a) {
                var { url: t, localCover: i, tmpFilePath: l } = (0, e.g)(a);
                this.setData({
                    videoList: [
                        {
                            videoUrl: t,
                            localCover: i,
                            tmpFilePath: l
                        }
                    ]
                });
            },
            handleDeleteVideo() {
                this.setData({
                    videoList: [],
                    isPlaying: false
                });
            },
            handleGoToImgMarkSet() {
                var that = this;
                var { galleryUrl: t, imageMark: i, collectionActivityNo: l, goodsId: r } = this;
                e.J.cancel(194);
                e.J.trigger(194, {
                    goodsImg: t && t.length > 0 ? t[0].url : '',
                    imgMark: i,
                    collectionActivityNo: l,
                    goodsId: r
                });
                e.J.cancel(196);
                e.J.listen(196, function () {
                    that.onImgMarkUpdate(...arguments);
                });
                (0, e.O)({
                    url: e.L.imgMarkSet
                });
            },
            onImgMarkUpdate(a) {
                var { markInfo: e } = a;
                this.setData({
                    imageMark: e
                });
            },
            openMarkExplainDialog() {
                this.setData({
                    showMarkExplainDialog: true
                });
            },
            closeMarkExplainDialog() {
                this.setData({
                    showMarkExplainDialog: false
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/createChainDesc/createChainDesc.js'
    }
);
require('./packageCreate/pages/createChainDesc/createChainDesc.js');
