$gwx10_XC_78 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_78 || [];
        function gz$gwx10_XC_78_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_78_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_78_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_78_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'e-']);
                Z([
                    [2, '==='],
                    [[7], [3, 'content']],
                    [1, 'uploading']
                ]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/ac4f']]]);
                Z([[7], [3, 'videoUrl']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isPlaying']]
                    ],
                    [[7], [3, 'cover']]
                ]);
                Z([3, 'showSelect']);
                Z([3, 'a2u']);
                Z([a, [3, 'height: '], [[7], [3, 'height']], [3, 'rpx']]);
                Z([3, 'aspectFit']);
                Z([[7], [3, 'cover']]);
                Z([3, 'a2v']);
                Z([
                    [2, '!'],
                    [[7], [3, 'noVideoPlay']]
                ]);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/4ba6']]]);
                Z([3, 'a2p']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/6cf8']]]);
                Z([3, 'ea']);
                Z([3, 'aspectFill']);
                Z([
                    [2, '||'],
                    [[7], [3, 'cover']],
                    [[7], [3, 'defaultVideoCover']]
                ]);
                Z([3, 'iy']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/794d']]]);
                Z([3, 'iz']);
                Z([[7], [3, 'canEdit']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'canEdit']]
                    ],
                    [[7], [3, 'showAddBtn']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '&&'],
                        [
                            [2, '!'],
                            [[7], [3, 'customDelete']]
                        ],
                        [[7], [3, 'canEdit']]
                    ],
                    [[7], [3, 'videoUrl']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_78_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_78_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_78 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_78 = true;
        var x = ['./packageCreate/$/ew.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_78_1();
            var cPQC = _n('v');
            _rz(z, cPQC, 'class', 0, e, s, gg);
            var hQQC = _v();
            _(cPQC, hQQC);
            if (_oz(z, 1, e, s, gg)) {
                hQQC.wxVkey = 1;
                var oRQC = _n('a');
                _rz(z, oRQC, 'src', 2, e, s, gg);
                _(hQQC, oRQC);
            } else {
                hQQC.wxVkey = 2;
                var cSQC = _v();
                _(hQQC, cSQC);
                if (_oz(z, 3, e, s, gg)) {
                    cSQC.wxVkey = 1;
                    var lUQC = _v();
                    _(cSQC, lUQC);
                    if (_oz(z, 4, e, s, gg)) {
                        lUQC.wxVkey = 1;
                        var aVQC = _mz(z, 'v', ['bindtap', 5, 'class', 1], [], e, s, gg);
                        var eXQC = _mz(z, 'a', ['externalStyle', 7, 'mode', 1, 'src', 2, 'vClass', 3], [], e, s, gg);
                        _(aVQC, eXQC);
                        var tWQC = _v();
                        _(aVQC, tWQC);
                        if (_oz(z, 11, e, s, gg)) {
                            tWQC.wxVkey = 1;
                            var bYQC = _mz(z, 'a', ['src', 12, 'vClass', 1], [], e, s, gg);
                            _(tWQC, bYQC);
                        } else {
                            tWQC.wxVkey = 2;
                            var oZQC = _mz(z, 'a', ['src', 14, 'vClass', 1], [], e, s, gg);
                            _(tWQC, oZQC);
                            var x1QC = _mz(z, 'a', ['mode', 16, 'src', 1, 'vClass', 2], [], e, s, gg);
                            _(tWQC, x1QC);
                            var o2QC = _mz(z, 'a', ['src', 19, 'vClass', 1], [], e, s, gg);
                            _(tWQC, o2QC);
                        }
                        tWQC.wxXCkey = 1;
                        tWQC.wxXCkey = 3;
                        tWQC.wxXCkey = 3;
                        _(lUQC, aVQC);
                    } else {
                        lUQC.wxVkey = 2;
                    }
                    lUQC.wxXCkey = 1;
                    lUQC.wxXCkey = 3;
                } else if (_oz(z, 21, e, s, gg)) {
                    cSQC.wxVkey = 2;
                } else if (_oz(z, 22, e, s, gg)) {
                    cSQC.wxVkey = 3;
                }
                var oTQC = _v();
                _(hQQC, oTQC);
                if (_oz(z, 23, e, s, gg)) {
                    oTQC.wxVkey = 1;
                }
                cSQC.wxXCkey = 1;
                cSQC.wxXCkey = 3;
                oTQC.wxXCkey = 1;
            }
            hQQC.wxXCkey = 1;
            hQQC.wxXCkey = 3;
            hQQC.wxXCkey = 3;
            _(r, cPQC);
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
                g = '$gwx10_XC_78';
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
    $gwx10_XC_78();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/$/ew.wxml'] = [$gwx10_XC_78, './packageCreate/$/ew.wxml'];
} else {
    __wxAppCode__['packageCreate/$/ew.wxml'] = $gwx10_XC_78('./packageCreate/$/ew.wxml');
}
__wxRoute = 'packageCreate/$/ew';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/$/ew.js';
define(
    'packageCreate/$/ew.js',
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
        var e = require('../../c');
        var i = (0, e.eY)().isMac;
        (0, e.p)({
            d: {
                tmpFilePath: '',
                cover: '',
                content: '',
                showVideo: false
            },
            p: {
                itemContent: [
                    3,
                    {},
                    function (t) {
                        var { tmpFilePath: n = '', cover: o = '', content: d = '', localCover: a = '', videoUrl: r = '' } = t || {};
                        this.s({
                            videoUrl: i ? d || r : n || d || r,
                            tmpFilePath: n,
                            content: d,
                            cover: o || a || e.X
                        });
                    }
                ],
                isPlaying: [2, false],
                height: [1, 470],
                addHeight: [1, 202],
                addWidth: [1, 202],
                customAdd: [2, false],
                customPlay: [2, false],
                customDelete: [2, false],
                needUploadingCover: [2, true],
                videoType: [1, 1],
                needRisk: [2, true],
                canEdit: [2, true],
                noVideoPlay: [2, false],
                showAddBtn: [2, false]
            },
            m: {
                tw() {
                    this.t('canNotEditAddClick');
                },
                addVideo: (0, e._)(function () {
                    var that = this;
                    var { needRisk: i, customAdd: n, needUploadingCover: o } = that;
                    return n
                        ? that.t('add')
                        : (0, e.o)(
                              function () {
                                  return (0, e.A)(e.eZ, function (n) {
                                      return (0, e.d)(
                                          function () {
                                              if (n.tempFilePath) {
                                                  that.t('onUploading');
                                                  if (o) {
                                                      that.s({
                                                          content: 'uploading'
                                                      });
                                                  }
                                                  (0, e.i)({
                                                      title: '上传中'
                                                  });
                                                  return (0, e.f)((0, e.e_)(n.tempFilePath), function (o) {
                                                      var { url: d, md5: a } = o;
                                                      if (!d) {
                                                          throw (
                                                              ((0, e.h)({
                                                                  title: '视频上传失败，请重试',
                                                                  icon: 'none'
                                                              }),
                                                              new Error('视频上传失败，请重试'))
                                                          );
                                                      }
                                                      if (i) {
                                                          that.sendVideoRisk({
                                                              url: d,
                                                              md5: a
                                                          });
                                                      }
                                                      var r = e.X;
                                                      return (0, e.d)(
                                                          function () {
                                                              if (n.thumbTempFilePath) {
                                                                  return (0, e.f)(
                                                                      (0, e.at)({
                                                                          filePath: n.thumbTempFilePath
                                                                      }).catch(e.e),
                                                                      function (t) {
                                                                          var { originUrl: e } = t || {};
                                                                          r = e || r;
                                                                      }
                                                                  );
                                                              }
                                                          },
                                                          function () {
                                                              that.t('add', {
                                                                  url: (0, e.dT)(d),
                                                                  md5: a,
                                                                  localCover: r,
                                                                  tmpFilePath: n.tempFilePath
                                                              });
                                                          }
                                                      );
                                                  });
                                              }
                                          },
                                          function (i) {
                                              if (o) {
                                                  that.s({
                                                      content: ''
                                                  });
                                              }
                                              (0, e.j)();
                                          }
                                      );
                                  });
                              },
                              function (i) {
                                  that.t('chooseVideoFail', {
                                      e: i
                                  });
                                  if (o) {
                                      that.s({
                                          content: ''
                                      });
                                  }
                                  (0, e.j)();
                              }
                          );
                }),
                playEnded: function () {
                    this.customPlay ||
                        this.s({
                            isPlaying: false
                        });
                    this.t('ended');
                },
                showSelect() {
                    this.customPlay ||
                        this.s({
                            isPlaying: true
                        });
                    this.t('changeMediaInfo', {
                        itemContent: this.itemContent
                    });
                },
                sendVideoRisk: (0, e._)(function (i) {
                    var { url: n, md5: o } = i;
                    return (0, e.a8)(
                        (0, e.b)(
                            t(
                                t({}, e.e$),
                                {},
                                {
                                    data: {
                                        video_url: n,
                                        md5: o,
                                        video_type: this.videoType
                                    }
                                }
                            )
                        ).catch(e.e)
                    );
                }),
                handleDelete() {
                    this.t('onDelete');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCreate/$/ew.js'
    }
);
require('./packageCreate/$/ew.js');
