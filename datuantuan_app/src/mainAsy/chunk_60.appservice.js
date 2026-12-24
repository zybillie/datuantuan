$gwx3_XC_59 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_59 || [];
        function gz$gwx3_XC_59_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_59_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_59_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_59_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'changeSubscribeGuide']);
                Z([3, 'o2']);
                Z([3, 'handleSubscribeInfo']);
                Z([3, 'subscribeGuideV2']);
                Z([[7], [3, 'unAuthGuideSrc']]);
                Z([[7], [3, 'scene']]);
                Z([[7], [3, 'templateName']]);
                Z([[7], [3, 'unAuthGuideTitle']]);
                Z([[7], [3, 'triggerSubscribe']]);
                Z([3, '0']);
                Z([3, 'emptyFunction']);
                Z([
                    a,
                    [3, 'zy '],
                    [
                        [2, '?:'],
                        [[7], [3, 'showSubscribeGuidePanel']],
                        [1, 'h4'],
                        [1, '']
                    ]
                ]);
                Z([3, 'switchGuidePanel']);
                Z([3, 'h5']);
                Z(z[10]);
                Z([3, 'ih']);
                Z([3, 'widthFix']);
                Z([[7], [3, 'guideSrc']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_59_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_59_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_59 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_59 = true;
        var x = ['./mainAsy/a/cj.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_59_1();
            var oTR = _mz(
                z,
                'cd',
                [
                    'bind:changeSubscribeGuide',
                    0,
                    'bind:subscribe',
                    1,
                    'bind:subscribeInfo',
                    1,
                    'id',
                    2,
                    'imgSrc',
                    3,
                    'scene',
                    4,
                    'templateName',
                    5,
                    'title',
                    6,
                    'trigger',
                    7,
                    'useExternal',
                    8
                ],
                [],
                e,
                s,
                gg
            );
            _(r, oTR);
            var xUR = _mz(z, 'v', ['catch:touchmove', 10, 'class', 1], [], e, s, gg);
            var oVR = _mz(z, 'v', ['catch:tap', 12, 'class', 1], [], e, s, gg);
            var fWR = _n('v');
            _rz(z, fWR, 'catch:tap', 14, e, s, gg);
            var cXR = _mz(z, 'g', ['lazyLoad', -1, 'externalClass', 15, 'mode', 1, 'src', 2], [], e, s, gg);
            _(fWR, cXR);
            _(oVR, fWR);
            _(xUR, oVR);
            _(r, xUR);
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
                g = '$gwx3_XC_59';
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
    $gwx3_XC_59();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/cj.wxml'] = [$gwx3_XC_59, './mainAsy/a/cj.wxml'];
} else {
    __wxAppCode__['mainAsy/a/cj.wxml'] = $gwx3_XC_59('./mainAsy/a/cj.wxml');
}
__wxRoute = 'mainAsy/a/cj';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/cj.js';
define(
    'mainAsy/a/cj.js',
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

        var e = require('../../@babel/runtime/w');
        var t = require('../../c');
        require('../../n/bh/a');
        var i = 'feedsMinaSub';
        (0, t.p)({
            p: {
                triggerSubscribe: [2, false],
                guideSrc: [0, (0, t.u)('wx/4b87')],
                unAuthGuideSrc: [0, t.cy.NEW],
                unAuthGuideTitle: [0, '点击「允许」，以后不再询问'],
                templateName: [0, i],
                checkTemplate: [4, []],
                checkType: [1, 1],
                scene: [0, 'follow']
            },
            d: {
                SUBSCRIBE_GIF_MAP: t.cy,
                showSubscribeGuidePanel: false
            },
            templateList: [],
            subscribeComp: null,
            m: {
                emptyFunction() {},
                switchGuidePanel() {
                    var e = !this.showSubscribeGuidePanel;
                    this.t('changeSubscribeGuide', {
                        showSubscribeGuide: e
                    });
                    this.s({
                        showSubscribeGuidePanel: e
                    });
                    if (e && this.templateName === i) {
                        this.$impr({
                            page_el_sn: t.dG.resubscribeGuidePanelBlock
                        });
                    }
                },
                handleSubscribeInfo(e) {
                    var i = (0, t.g)(e);
                    var { templateList: a } = i;
                    this.templateList = a;
                    this.t('subscribeInfo', i);
                },
                vl: (0, t._)(function (e) {
                    if (void 0 === e) {
                        e = {};
                    }
                    var that = this;
                    var a = false;
                    return (0, t.d)(
                        function () {
                            if ((0, t.aE)(e)) {
                                return (0, t.A)(t.F, function (t) {
                                    e = t.itemSettings;
                                });
                            }
                        },
                        function () {
                            var { checkTemplate: s, checkType: c } = that;
                            if (s.length) {
                                a = 1 === c ? s.every((i) => (0, t.fF)(e[i])) : s.some((i) => (0, t.fF)(e[i]));
                            } else {
                                if (0 === (that.templateList || []).length) {
                                    return that.$infoByBatch({
                                        msg: 'templateList is empty'
                                    });
                                }
                                var u = that.templateList.map((e) => e.templateId);
                                a = u.every((i) => (0, t.fF)(e[i]));
                            }
                            return a;
                        }
                    );
                }),
                o2: (0, t._)(function (a) {
                    var s = false;
                    var that = this;
                    var { action: u, statusMap: l, allAuth: r } = (0, t.g)(a);
                    var n = ['error', 'allAuthReject', 'allAuth', 'mainSwitchOff'];
                    return (0, t.d)(
                        function () {
                            if (n.includes(u)) {
                                if ('error' === u && that.templateName === i) {
                                    t.aR.dispatch((0, t.bo)(true));
                                    t.aR.dispatch((0, t.bp)(t.cl.ACCEPT));
                                    that.t('updateLockSubStatus', {
                                        action: u
                                    });
                                }
                                return (0, t.f)(that.vl(), function (e) {
                                    if ('allAuthReject' === u || !e) {
                                        that.showSubscribeGuidePanel || that.switchGuidePanel();
                                        return void (s = true);
                                    }
                                    that.t('onSubscribeChange', {
                                        isFollow: true
                                    });
                                    s = true;
                                });
                            }
                        },
                        function (a) {
                            return s
                                ? a
                                : (function () {
                                      if ('success' === u && !r) {
                                          (0, t.by)();
                                          if (!that.templateList) {
                                              return;
                                          }
                                          return (0, t.f)((0, t.F)(that.templateList), function (a) {
                                              var { allAuth: s, allAccept: u, allReject: r, startActivityAllAccept: n, itemSettings: o } = a;
                                              return (0, t.f)(that.vl(o), function (a) {
                                                  that.$click({
                                                      page_el_sn: t.dG.accept,
                                                      extParams: e(
                                                          {
                                                              scene: that.scene,
                                                              is_show: true,
                                                              all_auth: s,
                                                              all_accept: u,
                                                              all_reject: r,
                                                              templateLen: that.templateList.length
                                                          },
                                                          l
                                                      )
                                                  });
                                                  if (that.templateName === i) {
                                                      (0, t.K)({
                                                          type: 'captain_subscribe_message',
                                                          tags: {
                                                              allAuth: s,
                                                              allReject: r,
                                                              allAccept: u
                                                          }
                                                      });
                                                  }
                                                  if (!s) {
                                                      var o = that.getSubscribeMsgComp();
                                                      if (o) {
                                                          o.resetTemplateCnt();
                                                      }
                                                      return that.$showToast({
                                                          title: '订阅失败'
                                                      });
                                                  }
                                                  if (that.templateName === i) {
                                                      t.aR.dispatch((0, t.bo)(true));
                                                      t.aR.dispatch((0, t.bp)(n ? t.cl.ACCEPT : t.cl.REJECT));
                                                  }
                                                  if (!a) {
                                                      return that.$showToast({
                                                          title: '订阅失败'
                                                      });
                                                  }
                                                  that.t('updateLockSubStatus', {
                                                      isFollow: true
                                                  });
                                              });
                                          });
                                      }
                                  })();
                        }
                    );
                }),
                getSubscribeMsgComp() {
                    this.subscribeComp || (this.subscribeComp = this.zpSelectComponent('#subscribeGuideV2'));
                    return this.subscribeComp;
                },
                goToSetting() {
                    t.w.openSetting();
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/cj.js'
    }
);
require('./mainAsy/a/cj.js');
