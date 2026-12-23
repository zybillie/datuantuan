$gwx4_XC_7 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_7 || [];
        function gz$gwx4_XC_7_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_7_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_7_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_7_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'show']]);
                Z([3, 'N3']);
                Z([1, false]);
                Z([3, 'gm']);
                Z([a, [3, 'top: -'], [[7], [3, 'relativeTop']], [3, 'rpx']]);
                Z([3, 'close']);
                Z([3, 'wx/e358']);
                Z([3, 'bq']);
                Z([
                    [2, '!'],
                    [[7], [3, 'replyCommentNo']]
                ]);
                Z([3, 'k7']);
                Z([[7], [3, 'photoList']]);
                Z([3, 'url']);
                Z([3, 'k9 k8']);
                Z([3, 'aspectFill']);
                Z([[6], [[7], [3, 'item']], [3, 'url']]);
                Z([3, 'k_']);
                Z([3, 'aeG']);
                Z([[7], [3, 'index']]);
                Z([3, 'wx/a56b']);
                Z([3, 'k-']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'replyCommentNo']]
                    ],
                    [
                        [2, '<'],
                        [[6], [[7], [3, 'photoList']], [3, 'length']],
                        [[7], [3, 'maxPhotoCount']]
                    ]
                ]);
                Z([3, 'chooseImg']);
                Z([3, 'la k8']);
                Z([3, 'wx/bdeb']);
                Z([3, 'lb']);
                Z([
                    [2, '!'],
                    [[7], [3, 'isB']]
                ]);
                Z([3, 'aeH']);
                Z([3, 'lc']);
                Z([
                    a,
                    [3, 'ld '],
                    [
                        [2, '&&'],
                        [[7], [3, 'isPrivate']],
                        [1, 'le']
                    ]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_7_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_7_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_7 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_7 = true;
        var x = ['./activityAsy/a/bc.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_7_1();
            var c9C = _v();
            _(r, c9C);
            if (_oz(z, 0, e, s, gg)) {
                c9C.wxVkey = 1;
                var o0C = _mz(z, 'c', ['bind:close', 1, 'showClose', 1], [], e, s, gg);
                var lAD = _mz(z, 'v', ['class', 3, 'style', 1], [], e, s, gg);
                var eDD = _mz(z, 'a', ['bind:tap', 5, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(lAD, eDD);
                var aBD = _v();
                _(lAD, aBD);
                if (_oz(z, 8, e, s, gg)) {
                    aBD.wxVkey = 1;
                    var bED = _n('v');
                    _rz(z, bED, 'class', 9, e, s, gg);
                    var xGD = _v();
                    _(bED, xGD);
                    var oHD = function (cJD, fID, hKD, gg) {
                        var cMD = _n('v');
                        _rz(z, cMD, 'class', 12, cJD, fID, gg);
                        var oND = _mz(z, 'a', ['mode', 13, 'src', 1, 'vClass', 2], [], cJD, fID, gg);
                        _(cMD, oND);
                        var lOD = _mz(z, 'a', ['bind:tap', 16, 'data-index', 1, 'src', 2, 'vClass', 3], [], cJD, fID, gg);
                        _(cMD, lOD);
                        _(hKD, cMD);
                        return hKD;
                    };
                    xGD.wxXCkey = 4;
                    _2z(z, 10, oHD, e, s, gg, xGD, 'item', 'index', 'url');
                    var oFD = _v();
                    _(bED, oFD);
                    if (_oz(z, 20, e, s, gg)) {
                        oFD.wxVkey = 1;
                        var aPD = _mz(z, 'v', ['bind:tap', 21, 'class', 1], [], e, s, gg);
                        var tQD = _mz(z, 'a', ['src', 23, 'vClass', 1], [], e, s, gg);
                        _(aPD, tQD);
                        _(oFD, aPD);
                    }
                    oFD.wxXCkey = 1;
                    oFD.wxXCkey = 3;
                    _(aBD, bED);
                }
                var tCD = _v();
                _(lAD, tCD);
                if (_oz(z, 25, e, s, gg)) {
                    tCD.wxVkey = 1;
                    var eRD = _mz(z, 'v', ['bind:tap', 26, 'class', 1], [], e, s, gg);
                    var bSD = _n('a');
                    _rz(z, bSD, 'vClass', 28, e, s, gg);
                    _(eRD, bSD);
                    _(tCD, eRD);
                }
                aBD.wxXCkey = 1;
                aBD.wxXCkey = 3;
                tCD.wxXCkey = 1;
                tCD.wxXCkey = 3;
                _(o0C, lAD);
                _(c9C, o0C);
            }
            c9C.wxXCkey = 1;
            c9C.wxXCkey = 3;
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
                g = '$gwx4_XC_7';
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
    $gwx4_XC_7();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/bc.wxml'] = [$gwx4_XC_7, './activityAsy/a/bc.wxml'];
} else {
    __wxAppCode__['activityAsy/a/bc.wxml'] = $gwx4_XC_7('./activityAsy/a/bc.wxml');
}
__wxRoute = 'activityAsy/a/bc';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/bc.js';
define(
    'activityAsy/a/bc.js',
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

        var t = require('../../@babel/runtime/w');
        var i = require('../../c');
        (0, i.p)({
            p: {
                show: [2, false],
                isB: [2, false],
                replyCommentNo: [0, ''],
                collectionActivityNo: [0, '']
            },
            d: {
                photoList: [],
                maxPhotoCount: 3,
                isPrivate: false,
                textValue: null,
                styles: 'top: 200rpx; transform: translate(-50%, 0%);',
                relativeTop: 0
            },
            m: {
                N3() {
                    var { photoList: t, textValue: i } = this;
                    t.length > 0 || i || this.close();
                },
                close() {
                    this.t('close');
                    if (this.isUploading) {
                        this.$hideLoading();
                    }
                    this.resetData();
                },
                resetData() {
                    this.isSubmiting = false;
                    this.isUploading = false;
                    this.s({
                        photoList: [],
                        isPrivate: false,
                        textValue: null
                    });
                },
                chooseImg: (0, i._)(function () {
                    var that = this;
                    if (!that.isUploading) {
                        return (0, i.o)(
                            function () {
                                var { photoList: e, maxPhotoCount: o } = that;
                                return (0, i.f)(
                                    (0, i.as)({
                                        count: o - e.length,
                                        sizeType: ['original', 'compressed']
                                    }).catch(i.e),
                                    function (o) {
                                        if (o && o.tempFilePaths) {
                                            var a = o.tempFilePaths;
                                            that.$showLoading({
                                                title: '上传中',
                                                mask: true
                                            });
                                            that.isUploading = true;
                                            var n = [];
                                            a.forEach((e) => {
                                                n.push(that.uploadRectImage(e).catch(i.e));
                                            });
                                            return (0, i.f)(Promise.all(n), function (i) {
                                                if ((i = i && i.filter((t) => t.url))) {
                                                    that.s(
                                                        {
                                                            photoList: e.concat(i)
                                                        },
                                                        () => {
                                                            that.$hideLoading();
                                                            that.isUploading = false;
                                                        }
                                                    );
                                                } else {
                                                    that.$hideLoading();
                                                    that.isUploading = false;
                                                }
                                            });
                                        }
                                    }
                                );
                            },
                            function () {
                                var { show: e } = that;
                                if (e) {
                                    (0, i.h)({
                                        title: '上传图片失败，请重试',
                                        icon: 'none'
                                    });
                                }
                                that.isUploading = false;
                            }
                        );
                    }
                }),
                uploadRectImage: (0, i._)(function (t) {
                    return (0, i.at)({
                        filePath: t,
                        anti: false
                    });
                }),
                aeG(t) {
                    var e = (0, i.g)(t, 'index');
                    var { photoList: o } = this;
                    var a = o.filter((t, i) => i !== e);
                    this.s({
                        photoList: a
                    });
                },
                aeH() {
                    var { isPrivate: t } = this;
                    this.s({
                        isPrivate: !t
                    });
                },
                handleInput(t) {
                    if (void 0 === t) {
                        t = {};
                    }
                    var e = (0, i.g)(t, 'value') || '';
                    this.s({
                        textValue: e
                    });
                },
                submit: (0, i._)(function () {
                    var that = this;
                    if (!that.isUploading && !that.isSubmiting) {
                        that.isSubmiting = true;
                        var { photoList: o, isPrivate: a, textValue: n, replyCommentNo: s, collectionActivityNo: r } = that;
                        var l = n && n.trim();
                        var c = l
                            ? [
                                  {
                                      type: 0,
                                      content: l,
                                      order: 0
                                  }
                              ]
                            : [];
                        if (
                            0 ===
                            (c = c.concat(
                                o.map((t, i) => ({
                                    type: 1,
                                    content: t.url,
                                    order: i + 1
                                }))
                            )).length
                        ) {
                            (0, i.h)({
                                title: '请填写留言内容',
                                icon: 'none'
                            });
                            return void (that.isSubmiting = false);
                        }
                        var u = {
                            comment_content_vos: c,
                            activity_no: r
                        };
                        s ? ((u.reply_comment_no = s), (u.action = 1)) : ((u.is_private = a), (u.action = 0));
                        return (0, i.G)(
                            (0, i.o)(
                                function () {
                                    return (0, i.f)(
                                        (function (e) {
                                            if (void 0 === e) {
                                                e = {};
                                            }
                                            return (0, i.b)(
                                                t(
                                                    t(
                                                        {
                                                            url: '/api/ktt_comment/customer/create'
                                                        },
                                                        e
                                                    ),
                                                    {},
                                                    {
                                                        $c: true
                                                    }
                                                )
                                            );
                                        })({
                                            data: u
                                        }).catch((t) => ({})),
                                        function (t) {
                                            var { result: o } = t;
                                            if (o) {
                                                (0, i.h)({
                                                    title: '发送成功',
                                                    icon: 'none'
                                                });
                                                that.resetData();
                                                that.t('submitSuccess');
                                            }
                                            that.isSubmiting = false;
                                        }
                                    );
                                },
                                function () {
                                    that.isSubmiting = false;
                                }
                            )
                        );
                    }
                }),
                handleFocus() {
                    this.s({
                        relativeTop: 240
                    });
                },
                handleBlur() {
                    this.s({
                        relativeTop: 0
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/bc.js'
    }
);
require('./activityAsy/a/bc.js');
