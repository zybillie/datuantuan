$gwx19_XC_47 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_47 || [];
        function gz$gwx19_XC_47_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_47_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_47_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_47_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '投诉与建议']);
                Z([3, 'handleGalleryUrlChange']);
                Z([[7], [3, 'imageUrls']]);
                Z([1, 24]);
                Z([3, 'doe']);
                Z([3, 'img-item-class']);
                Z([1, 8]);
                Z([1, 212]);
                Z(z[8]);
                Z([1, 138]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_47_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_47_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_47 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_47 = true;
        var x = ['./packageHelpSell/pages/helpSellerBatchApplyReport/helpSellerBatchApplyReport.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_47_1();
            var f9LB = _n('r');
            _rz(z, f9LB, 'style', 0, e, s, gg);
            var c0LB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(f9LB, c0LB);
            var hAMB = _mz(
                z,
                'ee',
                [
                    'useDefaultUpload',
                    -1,
                    'bind:onGalleryUrlChange',
                    2,
                    'galleryUrl',
                    1,
                    'grap',
                    2,
                    'imgClass',
                    3,
                    'itemClass',
                    4,
                    'itemBorderRadius',
                    5,
                    'itemHeight',
                    6,
                    'itemWidth',
                    7
                ],
                [],
                e,
                s,
                gg
            );
            _(f9LB, hAMB);
            var oBMB = _n('t');
            _rz(z, oBMB, 'deltaHeight', 10, e, s, gg);
            _(f9LB, oBMB);
            var cCMB = _n('t');
            _(f9LB, cCMB);
            _(r, f9LB);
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
                g = '$gwx19_XC_47';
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
    $gwx19_XC_47();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellerBatchApplyReport/helpSellerBatchApplyReport.wxml'] = [
        $gwx19_XC_47,
        './packageHelpSell/pages/helpSellerBatchApplyReport/helpSellerBatchApplyReport.wxml'
    ];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellerBatchApplyReport/helpSellerBatchApplyReport.wxml'] = $gwx19_XC_47(
        './packageHelpSell/pages/helpSellerBatchApplyReport/helpSellerBatchApplyReport.wxml'
    );
}
__wxRoute = 'packageHelpSell/pages/helpSellerBatchApplyReport/helpSellerBatchApplyReport';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellerBatchApplyReport/helpSellerBatchApplyReport.js';
define(
    'packageHelpSell/pages/helpSellerBatchApplyReport/helpSellerBatchApplyReport.js',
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

        var e = require('../../../@babel/runtime/w');
        var t = require('../../../c');
        var s = require('../../$/a5');
        var i = require('../../c');
        var r = [
            {
                name: '在我的团长群滥发广告',
                value: 6
            },
            {
                name: '在我的顾客群滥发广告',
                value: 7
            }
        ];
        var a = {
            6040001: '投诉次数超出限制',
            5000001: '无法找到对应的团',
            40003: '错误的请求参数'
        };
        (0, s.p)({
            pageProperties: i.ay,
            data: {
                REPORT_TYPE: r,
                selectedReportIndex: 0,
                imageUrls: [],
                describe: '',
                maxDescribeCount: 300
            },
            onChangeReportType(e) {
                var { value: s } = (0, t.g)(e);
                this.setData({
                    selectedReportIndex: s
                });
            },
            handleGalleryUrlChange(e) {
                var { galleryUrl: s } = (0, t.g)(e);
                this.setData({
                    imageUrls: s
                });
            },
            handleTextareaInput(e) {
                var s = (0, t.g)(e, 'value') || '';
                this.setData({
                    describe: s
                });
            },
            submit: (0, t.bX)(
                (0, t._)(function () {
                    var that = this;
                    if (!that.isSubmitSuccessed) {
                        var { describe: i, selectedReportIndex: u, imageUrls: l } = that;
                        if (l.length <= 0)
                            that.$showToast({
                                title: '未添加图片证据，请完善后重新提交'
                            });
                        else if (i) {
                            if (i.length < 15) {
                                that.$showToast({
                                    title: '您的投诉内容描述不足15字，请完善后重新提交'
                                });
                            } else {
                                if (!(i.length > 300)) {
                                    return (0, t.G)(
                                        (0, t.o)(
                                            function () {
                                                return (0, t.f)(
                                                    (function (s) {
                                                        if (void 0 === s) {
                                                            s = {};
                                                        }
                                                        return (0, t.b)(
                                                            e(
                                                                e(
                                                                    {
                                                                        url: '/api/ktt/safe/complaint/create'
                                                                    },
                                                                    s
                                                                ),
                                                                {},
                                                                {
                                                                    $e: true,
                                                                    $c: true
                                                                }
                                                            )
                                                        );
                                                    })({
                                                        data: {
                                                            user_no: that.$query.user_no,
                                                            type: r[u].value,
                                                            content: i,
                                                            img_urls: l.map((e) => e.url)
                                                        }
                                                    }),
                                                    function (e) {
                                                        if (e && 0 === e.status) {
                                                            that.submitSuccess();
                                                        }
                                                    }
                                                );
                                            },
                                            function (e) {
                                                var { errorMsg: t, errorCode: i } = e;
                                                if (6040001 === i) {
                                                    that.submitSuccess();
                                                } else {
                                                    that.$showToast({
                                                        title: t || a[i] || '系统错误'
                                                    });
                                                }
                                            }
                                        )
                                    );
                                }
                                that.$showToast({
                                    title: '您的投诉内容描述超过300字，请修改后重新提交'
                                });
                            }
                        } else {
                            that.$showToast({
                                title: '请输入投诉内容描述'
                            });
                        }
                    }
                }),
                300
            ),
            submitSuccess() {
                this.isSubmitSuccessed ||
                    ((this.isSubmitSuccessed = true),
                    this.$showToast({
                        title: '提交成功，正在返回...'
                    }),
                    (this.timer = setTimeout(() => {
                        (0, t.dy)();
                    }, 2000)));
            },
            onUnload() {
                if (this.timer) {
                    clearTimeout(this.timer);
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellerBatchApplyReport/helpSellerBatchApplyReport.js'
    }
);
require('./packageHelpSell/pages/helpSellerBatchApplyReport/helpSellerBatchApplyReport.js');
