$gwx7_XC_64 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_64 || [];
        function gz$gwx7_XC_64_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_64_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_64_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_64_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '引导团员关注']);
                Z([3, 'h']);
                Z([[6], [[7], [3, 'userInfo']], [3, 'avatar']]);
                Z([[7], [3, 'showCanvas']]);
                Z([3, 'generatePoster']);
                Z([3, 'generatePosterFail']);
                Z([1, 864]);
                Z([[7], [3, 'imageData']]);
                Z(z[4]);
                Z([3, 'scanCode']);
                Z([1, 718]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_64_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_64_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_64 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_64 = true;
        var x = ['./packageToB/pages/guideFollow/guideFollow.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_64_1();
            var h9FC = _n('r');
            _rz(z, h9FC, 'style', 0, e, s, gg);
            var cAGC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(h9FC, cAGC);
            var oBGC = _mz(z, 'g', ['externalClass', 2, 'src', 1], [], e, s, gg);
            _(h9FC, oBGC);
            var o0FC = _v();
            _(h9FC, o0FC);
            if (_oz(z, 4, e, s, gg)) {
                o0FC.wxVkey = 1;
                var lCGC = _mz(
                    z,
                    'dg',
                    ['bind:generatePoster', 5, 'bind:generatePosterFail', 1, 'height', 2, 'imageData', 3, 'show', 4, 'trackShareType', 5, 'width', 6],
                    [],
                    e,
                    s,
                    gg
                );
                _(o0FC, lCGC);
            }
            o0FC.wxXCkey = 1;
            o0FC.wxXCkey = 3;
            _(r, h9FC);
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
                g = '$gwx7_XC_64';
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
    $gwx7_XC_64();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/guideFollow/guideFollow.wxml'] = [$gwx7_XC_64, './packageToB/pages/guideFollow/guideFollow.wxml'];
} else {
    __wxAppCode__['packageToB/pages/guideFollow/guideFollow.wxml'] = $gwx7_XC_64('./packageToB/pages/guideFollow/guideFollow.wxml');
}
__wxRoute = 'packageToB/pages/guideFollow/guideFollow';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/guideFollow/guideFollow.js';
define(
    'packageToB/pages/guideFollow/guideFollow.js',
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
        var a = require('../../$/a5');
        var t = require('../../c');
        var r = (0, e.c7)();
        var o = 'https://promotion.pddpic.com/promo/ktt/wx/1d99.png.slim.png';
        (0, a.p)({
            pageProperties: t.aJ,
            nextPullId: 1,
            data: {
                shareinfo: {},
                userNo: '',
                qrCodeUrl: o,
                showCanvas: true,
                imageData: {
                    images: [
                        {
                            url: o,
                            x: 0,
                            y: 0,
                            width: 686,
                            height: 832
                        },
                        {
                            url: r.avatar,
                            x: 300,
                            y: 40,
                            width: 88,
                            height: 88,
                            action: [
                                {
                                    width: 88,
                                    method: 'resize'
                                }
                            ]
                        }
                    ],
                    text: [
                        {
                            str: '<view font="PingFang SC Regular 29">' + r.nickName + '</view>',
                            align: 'center',
                            x: 343,
                            y: 144,
                            color: '#FFFFFF',
                            width: 600
                        }
                    ]
                },
                userInfo: {},
                needDownload: true
            },
            onLoad() {
                this.initShareInfo();
            },
            initShareInfo() {
                var { userNo: a } = (0, e.hq)();
                this.setData(
                    {
                        userNo: a
                    },
                    () => {
                        this.updateShareInfo();
                    }
                );
            },
            updateShareInfo: (0, e._)(function () {
                var that = this;
                var { userNo: r } = that;
                return (0, e.G)(
                    (0, e.o)(function () {
                        return (0, e.f)(t.aK.call(that, r), function (e) {
                            that.setData({
                                shareinfo: e
                            });
                        });
                    }, e.q)
                );
            }),
            onShareAppMessage(a) {
                var { shareinfo: t } = this;
                return e.gk.call(
                    this,
                    {},
                    {
                        shareinfo: t
                    }
                );
            },
            handleSaveQRCode: (0, e._)(function () {
                var { qrCodeUrl: a, needDownload: t } = this;
                (0, e.Q)(a, {
                    needDownload: t,
                    successToast: '二维码已保存到相册，请手动分享给团员'
                }).catch(e.e);
                return (0, e.f)();
            }),
            generatePoster(e) {
                var { url: a } = e.detail;
                this.setData({
                    qrCodeUrl: a,
                    showCanvas: false,
                    needDownload: false
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/guideFollow/guideFollow.js'
    }
);
require('./packageToB/pages/guideFollow/guideFollow.js');
