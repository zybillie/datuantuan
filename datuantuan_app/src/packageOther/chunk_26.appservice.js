$gwx15_XC_19 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_19 || [];
        function gz$gwx15_XC_19_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_19_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_19_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_19_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '我要申诉']);
                Z([
                    [2, '||'],
                    [[7], [3, 'canEdit']],
                    [[6], [[7], [3, 'imageList']], [3, 'length']]
                ]);
                Z([3, '上传材料']);
                Z([3, 'P2']);
                Z([[7], [3, 'canEdit']]);
                Z([1, 4]);
                Z([[7], [3, 'imageList']]);
                Z([1, 24]);
                Z([3, 'att']);
                Z([1, false]);
                Z([1, 152]);
                Z(z[11]);
                Z([3, 'P4']);
                Z([3, 'HB']);
                Z([
                    a,
                    [3, 'aq7 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'canEdit']],
                        [1, ''],
                        [1, 'fk1']
                    ]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'canEdit']]
                ]);
                Z([1, 200]);
                Z([
                    [2, '?:'],
                    [[7], [3, 'canEdit']],
                    [1, '请输入申诉说明'],
                    [1, '']
                ]);
                Z([3, 'v4']);
                Z([a, [3, 'line-height: '], [[6], [[7], [3, 'textareaLayout']], [3, 'lineHeight']], [3, 'rpx;height: '], [[7], [3, 'textareaHeight']], [3, 'rpx']]);
                Z([[7], [3, 'comment']]);
                Z(z[5]);
                Z(z[5]);
                Z([3, 'submit-confirm']);
                Z([[7], [3, 'showHeaderHint']]);
                Z([3, 'P3']);
                Z([3, 'inner']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_19_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_19_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_19 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_19 = true;
        var x = ['./packageOther/pages/complaintAppeal/complaintAppeal.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_19_1();
            var o8S = _n('r');
            _rz(z, o8S, 'style', 0, e, s, gg);
            var eBT = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(o8S, eBT);
            var l9S = _v();
            _(o8S, l9S);
            if (_oz(z, 2, e, s, gg)) {
                l9S.wxVkey = 1;
                var bCT = _mz(
                    z,
                    'ee',
                    [
                        'noGrayBg',
                        -1,
                        'useDefaultUpload',
                        -1,
                        'addTitle',
                        3,
                        'bind:onGalleryUrlChange',
                        1,
                        'canEdit',
                        2,
                        'countOneLine',
                        3,
                        'galleryUrl',
                        4,
                        'grap',
                        5,
                        'imgClass',
                        6,
                        'isRect',
                        7,
                        'itemHeight',
                        8,
                        'itemWidth',
                        9
                    ],
                    [],
                    e,
                    s,
                    gg
                );
                _(l9S, bCT);
            }
            var oDT = _mz(
                z,
                'textarea',
                ['bindinput', 13, 'bindlinechange', 1, 'class', 2, 'disabled', 3, 'maxlength', 4, 'placeholder', 5, 'placeholderClass', 6, 'style', 7, 'value', 8],
                [],
                e,
                s,
                gg
            );
            var xET = _v();
            _(oDT, xET);
            if (_oz(z, 22, e, s, gg)) {
                xET.wxVkey = 1;
            }
            xET.wxXCkey = 1;
            _(o8S, oDT);
            var oFT = _n('t');
            _(o8S, oFT);
            var a0S = _v();
            _(o8S, a0S);
            if (_oz(z, 23, e, s, gg)) {
                a0S.wxVkey = 1;
                var fGT = _n('t');
                _(a0S, fGT);
            }
            var cHT = _mz(z, 'i', ['customWXContentSlot', -1, 'overDialog', -1, 'wxModal', -1, 'id', 24], [], e, s, gg);
            _(o8S, cHT);
            var tAT = _v();
            _(o8S, tAT);
            if (_oz(z, 25, e, s, gg)) {
                tAT.wxVkey = 1;
                var hIT = _mz(z, 'c', ['bind:close', 26, 'closeType', 1], [], e, s, gg);
                _(tAT, hIT);
            }
            l9S.wxXCkey = 1;
            l9S.wxXCkey = 3;
            a0S.wxXCkey = 1;
            a0S.wxXCkey = 3;
            tAT.wxXCkey = 1;
            tAT.wxXCkey = 3;
            _(r, o8S);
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
                g = '$gwx15_XC_19';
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
    $gwx15_XC_19();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/complaintAppeal/complaintAppeal.wxml'] = [$gwx15_XC_19, './packageOther/pages/complaintAppeal/complaintAppeal.wxml'];
} else {
    __wxAppCode__['packageOther/pages/complaintAppeal/complaintAppeal.wxml'] = $gwx15_XC_19('./packageOther/pages/complaintAppeal/complaintAppeal.wxml');
}
__wxRoute = 'packageOther/pages/complaintAppeal/complaintAppeal';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/complaintAppeal/complaintAppeal.js';
define(
    'packageOther/pages/complaintAppeal/complaintAppeal.js',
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
        var e = require('../../c');
        (0, t.f_)({
            pageProperties: e.af,
            initProperties: {
                lineCount: 0
            },
            data: {
                canEdit: false,
                lastChance: false,
                imageList: [],
                comment: '',
                hintText: '',
                showHeaderHint: false,
                textareaLayout: {
                    minHeight: 320,
                    lineHeight: 42,
                    padding: 18
                },
                textareaHeight: 320,
                orderComplaintId: ''
            },
            methods: {
                onLoad() {
                    t.J.listen('complaintAppealDetail', (t) => {
                        var {
                            orderComplaintId: a,
                            orderComplaintStatus: i,
                            complaintSecondType: n,
                            appealStatus: o,
                            curAppealCount: r,
                            appealContentImg: s = [],
                            appealContentText: l = ''
                        } = t;
                        this.s({
                            orderComplaintId: a,
                            canEdit: i !== e.ag.COMPLETE && (!e.ah.hasOwnProperty(o) || (o === e.ai.FAIL && 2 !== r)),
                            lastChance: o === e.ai.FAIL && 1 === r,
                            imageList: s.map((t) => ({
                                url: t
                            })),
                            comment: l,
                            hintText: (0, e.aj)(n),
                            showHeaderHint: !r
                        });
                    });
                },
                P2(e) {
                    var a = (0, t.g)(e, 'galleryUrl');
                    this.s({
                        imageList: a.map((t) => ({
                            url: t.url
                        }))
                    });
                },
                showHeaderHint() {
                    this.s({
                        showHeaderHint: true
                    });
                },
                P3() {
                    this.s({
                        showHeaderHint: false
                    });
                },
                P4(t) {
                    var e;
                    var a = (null === (e = null == t ? void 0 : t.detail) || void 0 === e ? void 0 : e.value) || '';
                    this.s({
                        comment: a
                    });
                },
                HB(t) {
                    var e;
                    var a = (null === (e = null == t ? void 0 : t.detail) || void 0 === e ? void 0 : e.lineCount) || 0;
                    this.lineCount = a;
                    this.P5();
                },
                P5() {
                    var { minHeight: t, lineHeight: e, padding: a } = this.textareaLayout;
                    var i = this.lineCount * e + 2 * a;
                    if (this.canEdit) {
                        i += e;
                    }
                    if (i !== this.textareaHeight) {
                        i > t
                            ? this.s({
                                  textareaHeight: i
                              })
                            : i !== t &&
                              this.s({
                                  textareaHeight: t
                              });
                    }
                },
                submit: (0, t._)(function () {
                    var that = this;
                    var { canEdit: a, imageList: i, comment: n, orderComplaintId: o } = that;
                    if (a) {
                        if (n) {
                            return (0, t.f)(
                                that
                                    .$showModal({
                                        confirmText: '确认',
                                        cancelText: '取消',
                                        id: 'submit-confirm'
                                    })
                                    .catch(t.e),
                                function (a) {
                                    return (0, t.D)(function () {
                                        if (null == a ? void 0 : a.confirm) {
                                            return (0, t.f)(
                                                that.$baseRequest({
                                                    url: '/api/ktt_gateway/safe/order/complaint/appeal',
                                                    $s: true,
                                                    $c: true,
                                                    data: {
                                                        orderComplaintId: o,
                                                        contentText: n,
                                                        imgList: i.map((t) => {
                                                            var { url: e } = t;
                                                            return e;
                                                        })
                                                    }
                                                }),
                                                function (a) {
                                                    if (null == a ? void 0 : a.success) {
                                                        that.$showToast({
                                                            title: '提交成功'
                                                        });
                                                        setTimeout(() => {
                                                            (0, t.dy)();
                                                        }, 1000);
                                                    }
                                                }
                                            );
                                        }
                                    });
                                }
                            );
                        }
                        that.$showToast({
                            title: '请输入申诉说明'
                        });
                    }
                })
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/complaintAppeal/complaintAppeal.js'
    }
);
require('./packageOther/pages/complaintAppeal/complaintAppeal.js');
