$gwx3_XC_15 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_15 || [];
        function gz$gwx3_XC_15_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_15_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_15_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_15_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[6], [[7], [3, '$appData']], [3, 'isAndroid']],
                        [
                            [2, '?:'],
                            [[7], [3, 'privateRemarkFocus']],
                            [1, 'top: calc(50% - 268rpx)'],
                            [1, '']
                        ],
                        [1, '']
                    ],
                    [3, ' '],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [
                                [2, '=='],
                                [[7], [3, 'keyboardHeight']],
                                [1, 0]
                            ],
                            [
                                [2, '!'],
                                [[7], [3, 'privateRemarkFocus']]
                            ]
                        ],
                        [1, ''],
                        [1, 'top: calc(50% - 268rpx)']
                    ]
                ]);
                Z([3, 'a__']);
                Z([3, 'vi']);
                Z([[7], [3, 'businessRemarkMediaList']]);
                Z([3, 'url']);
                Z([3, 'e9 a-e']);
                Z([3, 'vj']);
                Z([3, 'aspectFill']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'type']],
                        [[6], [[7], [3, 'ELEMENTS_INFO_TYPE']], [3, 'VIDEO']]
                    ],
                    [[6], [[7], [3, 'item']], [3, 'coverUrl']],
                    [[6], [[7], [3, 'item']], [3, 'url']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'type']],
                    [[6], [[7], [3, 'ELEMENTS_INFO_TYPE']], [3, 'VIDEO']]
                ]);
                Z([
                    [2, '<'],
                    [[6], [[7], [3, 'businessRemarkMediaList']], [3, 'length']],
                    [[7], [3, 'MAX_IMG_NUM']]
                ]);
                Z([[7], [3, 'canEditPrivateRemark']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_15_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_15_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_15 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_15 = true;
        var x = ['./mainAsy/a/b8.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_15_1();
            var cVF = _mz(z, 'c', ['bind:close', 0, 'closeType', 1, 'styles', 1], [], e, s, gg);
            var hWF = _n('v');
            _rz(z, hWF, 'class', 3, e, s, gg);
            var cYF = _n('v');
            _rz(z, cYF, 'class', 4, e, s, gg);
            var l1F = _v();
            _(cYF, l1F);
            var a2F = function (e4F, t3F, b5F, gg) {
                var x7F = _n('v');
                _rz(z, x7F, 'class', 7, e4F, t3F, gg);
                var f9F = _mz(z, 'j', ['externalClass', 8, 'mode', 1, 'src', 2], [], e4F, t3F, gg);
                _(x7F, f9F);
                var o8F = _v();
                _(x7F, o8F);
                if (_oz(z, 11, e4F, t3F, gg)) {
                    o8F.wxVkey = 1;
                }
                o8F.wxXCkey = 1;
                _(b5F, x7F);
                return b5F;
            };
            l1F.wxXCkey = 4;
            _2z(z, 5, a2F, e, s, gg, l1F, 'item', 'index', 'url');
            var oZF = _v();
            _(cYF, oZF);
            if (_oz(z, 12, e, s, gg)) {
                oZF.wxVkey = 1;
            }
            oZF.wxXCkey = 1;
            _(hWF, cYF);
            var oXF = _v();
            _(hWF, oXF);
            if (_oz(z, 13, e, s, gg)) {
                oXF.wxVkey = 1;
            }
            oXF.wxXCkey = 1;
            _(cVF, hWF);
            _(r, cVF);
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
                g = '$gwx3_XC_15';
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
    $gwx3_XC_15();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/b8.wxml'] = [$gwx3_XC_15, './mainAsy/a/b8.wxml'];
} else {
    __wxAppCode__['mainAsy/a/b8.wxml'] = $gwx3_XC_15('./mainAsy/a/b8.wxml');
}
__wxRoute = 'mainAsy/a/b8';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/b8.js';
define(
    'mainAsy/a/b8.js',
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

        var e = require('../../c');
        var a = 200;
        (0, e.p)({
            p: {
                isModify: Boolean,
                remark: [0, ''],
                privateRemark: [
                    0,
                    '',
                    function (e) {
                        if (e) {
                            this.s({
                                showPrivate: true
                            });
                        }
                    }
                ],
                businessRemarkMediaList: [4, []],
                canEditPrivateRemark: Boolean,
                isSelectPrivateRemark: [2, false]
            },
            componentId: e.al.remarkDialog,
            d: {
                remark: '',
                privateRemark: '',
                showPrivate: false,
                MAX_INPUT_LENGTH: a,
                remarkFocus: false,
                privateRemarkFocus: false,
                keyboardHeight: 0,
                MAX_IMG_NUM: 4,
                ELEMENTS_INFO_TYPE: e.d4
            },
            lifetimes: {
                attached() {
                    this.submit = (0, e.t)(this.submit, 1500);
                    var { isSelectPrivateRemark: a } = this;
                    if (a) {
                        this.s({
                            privateRemarkFocus: true
                        });
                    } else {
                        this.s({
                            remarkFocus: true
                        });
                    }
                }
            },
            m: {
                close() {
                    this.t('close');
                },
                submit() {
                    var { remark: e, privateRemark: a, canEditPrivateRemark: i, businessRemarkMediaList: t } = this;
                    this.t('submit', {
                        remark: e,
                        privateRemark: a,
                        canEditPrivateRemark: i,
                        businessRemarkMediaList: t
                    });
                },
                uY(e) {
                    var { value: i } = e.detail;
                    this.s({
                        remark: i.slice(0, a)
                    });
                },
                uZ(e) {
                    var { value: i } = e.detail;
                    this.s({
                        remark: i.slice(0, a),
                        remarkFocus: false,
                        keyboardHeight: 0
                    });
                },
                u0(e) {
                    this.s({
                        remarkFocus: true,
                        keyboardHeight: e.detail.height
                    });
                },
                u1(e) {
                    var { value: i } = e.detail;
                    this.s({
                        privateRemark: i.slice(0, a)
                    });
                },
                u2(e) {
                    var { value: i } = e.detail;
                    this.s({
                        privateRemark: i.slice(0, a),
                        privateRemarkFocus: false
                    });
                },
                u3() {
                    this.s({
                        privateRemarkFocus: true
                    });
                },
                u4() {
                    this.s({
                        showPrivate: true
                    });
                },
                handleDeleteMedia(a) {
                    var i = (0, e.g)(a, 'index');
                    var { businessRemarkMediaList: t } = this;
                    t.splice(i, 1);
                    this.s({
                        businessRemarkMediaList: t
                    });
                },
                handleTapAddImg: (0, e.t)(function () {
                    if ((0, e.fu)()) {
                        this.handleAddMedia();
                    } else {
                        this.handleAddImg();
                    }
                }, 300),
                handleAddImg: (0, e._)(function () {
                    var that = this;
                    var { businessRemarkMediaList: i, MAX_IMG_NUM: t } = that;
                    var r = t - i.length;
                    return (0, e.f)(
                        (0, e.as)({
                            count: r,
                            sizeType: ['original', 'compressed'],
                            sourceType: ['album', 'camera']
                        }).catch(e.e),
                        function (t) {
                            var { tempFilePaths: r = [] } = t || {};
                            if (0 !== r.length) {
                                that.$showLoading({
                                    mask: true
                                });
                                var s = false;
                                return (0, e.n)(
                                    (0, e.fv)(r, function (a) {
                                        return (0, e.f)(
                                            (0, e.at)({
                                                filePath: a,
                                                anti: false
                                            }).catch(e.e),
                                            function (a) {
                                                var { originUrl: t = '' } = a || {};
                                                t
                                                    ? i.push({
                                                          url: t,
                                                          type: e.d4.IMAGE
                                                      })
                                                    : (s = true);
                                            }
                                        );
                                    }),
                                    function () {
                                        that.$hideLoading();
                                        if (s) {
                                            that.$showToast({
                                                title: '传失败，请重试'
                                            });
                                        }
                                        that.s({
                                            businessRemarkMediaList: i
                                        });
                                    }
                                );
                            }
                        }
                    );
                }),
                handleAddMedia: (0, e._)(function () {
                    var that = this;
                    var { businessRemarkMediaList: i, MAX_IMG_NUM: t } = that;
                    var r = t - i.length;
                    return (0, e.f)(
                        e.w
                            .chooseMedia({
                                count: r,
                                mediaType: ['mix'],
                                maxDuration: 60,
                                sourceType: ['album', 'camera'],
                                sizeType: ['original', 'compressed']
                            })
                            .catch(e.e),
                        function (t) {
                            var { tempFiles: r = [] } = t || {};
                            if (0 !== r.length) {
                                that.$showLoading({
                                    mask: true
                                });
                                var s = false;
                                return (0, e.n)(
                                    (0, e.fv)(r, function (a) {
                                        var { tempFilePath: t, fileType: r, thumbTempFilePath: n } = a;
                                        return (0, e.D)(function () {
                                            return 'image' === r
                                                ? (0, e.f)(
                                                      (0, e.at)({
                                                          filePath: t,
                                                          anti: false
                                                      }).catch(e.e),
                                                      function (a) {
                                                          var { originUrl: t = '' } = a || {};
                                                          t
                                                              ? i.push({
                                                                    url: t,
                                                                    type: e.d4.IMAGE
                                                                })
                                                              : (s = true);
                                                      }
                                                  )
                                                : (0, e.D)(function () {
                                                      if ('video' === r) {
                                                          return (0, e.f)((0, e.e_)(t), function (a) {
                                                              var { url: t } = a;
                                                              return (0, e.D)(function () {
                                                                  if (t) {
                                                                      var a = '';
                                                                      return (0, e.d)(
                                                                          function () {
                                                                              if (n) {
                                                                                  return (0, e.f)(
                                                                                      (0, e.at)({
                                                                                          filePath: n
                                                                                      }).catch(e.e),
                                                                                      function (e) {
                                                                                          var { originUrl: i } = e || {};
                                                                                          if (i) {
                                                                                              a = i;
                                                                                          }
                                                                                      }
                                                                                  );
                                                                              }
                                                                          },
                                                                          function () {
                                                                              i.push({
                                                                                  url: t,
                                                                                  coverUrl: a,
                                                                                  type: e.d4.VIDEO
                                                                              });
                                                                          }
                                                                      );
                                                                  }
                                                                  s = true;
                                                              });
                                                          });
                                                      }
                                                  });
                                        });
                                    }),
                                    function () {
                                        that.$hideLoading();
                                        if (s) {
                                            that.$showToast({
                                                title: '传失败，请重试'
                                            });
                                        }
                                        that.s({
                                            businessRemarkMediaList: i
                                        });
                                    }
                                );
                            }
                        }
                    );
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/b8.js'
    }
);
require('./mainAsy/a/b8.js');
