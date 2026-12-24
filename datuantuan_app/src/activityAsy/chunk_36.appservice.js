$gwx4_XC_30 = (function (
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
        var p_ = {};
        __WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {};
        __WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
        __WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_30 || [];
        function gz$gwx4_XC_30_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_30_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_30_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_30_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'emptyFunction']);
                Z([
                    a,
                    [3, 'h3 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'show']],
                        [1, 'h4'],
                        [1, '']
                    ]
                ]);
                Z([3, 'close']);
                Z([3, 'h5']);
                Z(z[2]);
                Z([3, 'wx/67fb']);
                Z([3, 'bq']);
                Z([[7], [3, 'tabs']]);
                Z([[6], [[7], [3, 'item']], [3, 'select']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'selectTabId']],
                    [[6], [[7], [3, 'TAB_ID']], [3, 'INVITATION_CARD']]
                ]);
                Z([3, 'height:968rpx']);
                Z([3, 'h_']);
                Z([3, 'wx/7896']);
                Z([3, 'ia']);
                Z([3, 'lr']);
                Z([[6], [[7], [3, 'shareCard']], [3, 'imageUrl']]);
                Z([3, 'id']);
                Z([3, 'wx/9c61']);
                Z(z[13]);
                Z([3, 'redPacket']);
                Z([
                    [2, '==='],
                    [[7], [3, 'selectTabId']],
                    [[6], [[7], [3, 'TAB_ID']], [3, 'SUBSCRIPTION_TUTORIAL']]
                ]);
                Z(z[0]);
                Z([[6], [[7], [3, 'poster']], [3, 'imageUrl']]);
                Z([3, 'ih']);
                Z([
                    [2, '==='],
                    [[7], [3, 'selectTabId']],
                    [[6], [[7], [3, 'TAB_ID']], [3, 'INVITE_LINK']]
                ]);
                Z(z[0]);
                Z(z[10]);
                Z([3, 'wx/f94c']);
                Z([3, 'iq']);
                Z([3, 'wx/ed2c']);
                Z(z[28]);
                Z(z[19]);
                Z(z[19]);
                Z([3, 'ls']);
                Z([3, 'ii']);
                Z([3, 'wx/2ce8']);
                Z([3, 'ij']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_30_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_30_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_30 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_30 = true;
        var x = ['./activityAsy/a/x.wxml'];
        d_[x[0]] = {};
        d_[x[0]]['redPacket'] = function (e, s, r, gg) {
            var z = gz$gwx4_XC_30_1();
            var b = x[0] + ':redPacket';
            r.wxVkey = b;
            gg.f = $gdc(f_['./activityAsy/a/x.wxml'], '', 1);
            if (p_[b]) {
                _wl(b, x[0]);
                return;
            }
            p_[b] = true;
            try {
                var oB = _mz(z, 'v', ['catch:tap', 33, 'class', 1], [], e, s, gg);
                var xC = _mz(z, 'a', ['src', 35, 'vClass', 1], [], e, s, gg);
                _(oB, xC);
                _(r, oB);
            } catch (err) {
                console.log('CatchClause', err);
                console.log('CatchClause', err);
                p_[b] = false;
                throw err;
            }
            p_[b] = false;
            return r;
        };
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_30_1();
            var eHN = _mz(z, 'v', ['catch:touchmove', 0, 'class', 1], [], e, s, gg);
            var bIN = _mz(z, 'v', ['catch:tap', 2, 'class', 1], [], e, s, gg);
            var xKN = _mz(z, 'a', ['catch:tap', 4, 'src', 1, 'vClass', 2], [], e, s, gg);
            _(bIN, xKN);
            var oLN = _v();
            _(bIN, oLN);
            var fMN = function (hON, cNN, oPN, gg) {
                var oRN = _v();
                _(oPN, oRN);
                if (_oz(z, 8, hON, cNN, gg)) {
                    oRN.wxVkey = 1;
                }
                oRN.wxXCkey = 1;
                return oPN;
            };
            oLN.wxXCkey = 2;
            _2z(z, 7, fMN, e, s, gg, oLN, 'item', 'index', '');
            var oJN = _v();
            _(bIN, oJN);
            if (_oz(z, 9, e, s, gg)) {
                oJN.wxVkey = 1;
                var lSN = _n('v');
                _rz(z, lSN, 'style', 10, e, s, gg);
                var aTN = _n('v');
                _rz(z, aTN, 'class', 11, e, s, gg);
                var tUN = _mz(z, 'a', ['src', 12, 'vClass', 1], [], e, s, gg);
                _(aTN, tUN);
                var eVN = _mz(z, 'a', ['bind:onError', 14, 'src', 1, 'vClass', 2], [], e, s, gg);
                _(aTN, eVN);
                var bWN = _mz(z, 'a', ['src', 17, 'vClass', 1], [], e, s, gg);
                _(aTN, bWN);
                _(lSN, aTN);
                var oXN = _v();
                _(lSN, oXN);
                var xYN = _oz(z, 19, e, s, gg);
                var oZN = _gd(x[0], xYN, e_, d_);
                if (oZN) {
                    var f1N = {};
                    var cur_globalf = gg.f;
                    oXN.wxXCkey = 3;
                    oZN(f1N, f1N, oXN, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(xYN, x[0], 1, 1092);
                }
                _(oJN, lSN);
            } else if (_oz(z, 20, e, s, gg)) {
                oJN.wxVkey = 2;
                var c2N = _n('v');
                _rz(z, c2N, 'catch:tap', 21, e, s, gg);
                var h3N = _mz(z, 'a', ['lazyLoad', -1, 'src', 22, 'vClass', 1], [], e, s, gg);
                _(c2N, h3N);
                _(oJN, c2N);
            } else if (_oz(z, 24, e, s, gg)) {
                oJN.wxVkey = 3;
                var o4N = _mz(z, 'v', ['catch:tap', 25, 'style', 1], [], e, s, gg);
                var c5N = _mz(z, 'a', ['src', 27, 'vClass', 1], [], e, s, gg);
                _(o4N, c5N);
                var o6N = _mz(z, 'a', ['src', 29, 'vClass', 1], [], e, s, gg);
                _(o4N, o6N);
                var l7N = _v();
                _(o4N, l7N);
                var a8N = _oz(z, 31, e, s, gg);
                var t9N = _gd(x[0], a8N, e_, d_);
                if (t9N) {
                    var e0N = {};
                    var cur_globalf = gg.f;
                    l7N.wxXCkey = 3;
                    t9N(e0N, e0N, l7N, gg);
                    gg.f = cur_globalf;
                } else {
                    _w(a8N, x[0], 1, 1879);
                }
                _(oJN, o4N);
            }
            oJN.wxXCkey = 1;
            oJN.wxXCkey = 3;
            oJN.wxXCkey = 3;
            oJN.wxXCkey = 3;
            _(eHN, bIN);
            _(r, eHN);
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
                g = '$gwx4_XC_30';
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
    $gwx4_XC_30();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/x.wxml'] = [$gwx4_XC_30, './activityAsy/a/x.wxml'];
} else {
    __wxAppCode__['activityAsy/a/x.wxml'] = $gwx4_XC_30('./activityAsy/a/x.wxml');
}
__wxRoute = 'activityAsy/a/x';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/x.js';
define(
    'activityAsy/a/x.js',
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
        var s = {
            INVITATION_CARD: 0,
            SUBSCRIPTION_TUTORIAL: 1,
            INVITE_LINK: 2
        };
        var a = {
            card: 8140132,
            poster: 8140133,
            redPacketSet: 8302520
        };
        (0, t.p)({
            p: {
                show: [
                    2,
                    false,
                    function (e, t) {
                        if (e && e !== t) {
                            this.reset();
                            this.lq();
                            this.$impr({
                                page_el_sn: a.card
                            });
                        }
                    }
                ],
                shareCard: [3, {}]
            },
            d: {
                TAB_ID: s,
                tabs: [
                    {
                        id: s.INVITATION_CARD,
                        title: '邀请卡片',
                        select: true
                    },
                    {
                        id: s.INVITE_LINK,
                        title: '邀请链接',
                        select: false
                    },
                    {
                        id: s.SUBSCRIPTION_TUTORIAL,
                        title: '订阅教程',
                        select: false
                    }
                ],
                selectTabId: s.INVITATION_CARD,
                poster: {},
                type: 104,
                tracking: a
            },
            lastTabIdx: 0,
            lifetimes: {
                created() {
                    this.lastTabIdx = 0;
                }
            },
            m: {
                reset() {
                    var { tabs: e } = this;
                    e[this.lastTabIdx].select = false;
                    e[0].select = true;
                    this.lastTabIdx = 0;
                    this.s({
                        selectTabId: s.INVITATION_CARD,
                        tabs: e
                    });
                },
                select(e) {
                    var { idx: r } = (0, t.g)(e);
                    var { tabs: i } = this;
                    if (this.lastTabIdx !== r) {
                        i[r].select = true;
                        i[this.lastTabIdx].select = false;
                        this.lastTabIdx = r;
                        var l = i[r].id;
                        this.s({
                            tabs: i,
                            selectTabId: l
                        });
                        this.$impr({
                            page_el_sn: l === s.INVITATION_CARD ? a.card : a.poster
                        });
                    }
                },
                lq: (0, t._)(function () {
                    var e;
                    var that = this;
                    return (0, t.f)(
                        null === (e = that.$currentPage) || void 0 === e
                            ? void 0
                            : e.$prepareShare(
                                  {
                                      posterMsgFromServer: {
                                          path: t.L.captain,
                                          shareScene: 104
                                      }
                                  },
                                  104
                              ),
                        function (e) {
                            var { nextPoster: t } = e || {};
                            that.s({
                                poster: t
                            });
                        }
                    );
                }),
                lr() {
                    (0, t.K)({
                        type: 'share_image_preload',
                        tags: {
                            type: 'fail'
                        }
                    });
                },
                close() {
                    this.t('close');
                },
                ls() {
                    (0, t.O)({
                        url: t.L.subscribeRedPacket
                    });
                    this.$click({
                        page_el_sn: a.redPacketSet
                    });
                },
                saveImage() {
                    var { poster: e } = this;
                    if (e && e.imageUrl) {
                        (0, t.Q)(e.imageUrl, {
                            needDownload: true,
                            successToast: '图片保存成功，可以去朋友圈分享啦'
                        })
                            .then(() => {
                                this.t('close');
                            })
                            .catch((t) => {
                                this.$errorV2({
                                    name: '保存海报到相册失败: subscribeSharePanel',
                                    data: {
                                        imageUrl: e.imageUrl,
                                        errMsg: t
                                    },
                                    errorCode: 17723201
                                });
                            });
                    }
                    this.$click({
                        page_el_sn: a.poster
                    });
                },
                lt() {
                    this.t('close');
                    this.$click({
                        page_el_sn: a.card
                    });
                },
                emptyFunction() {},
                lu() {
                    var e;
                    var that = this;
                    var a = (0, t.k)(this, '$currentPage.pageProperties.page_sn') + '_subscription_shorLink';
                    var r =
                        null === (e = this.$currentPage) || void 0 === e
                            ? void 0
                            : e.$share({
                                  type: 104,
                                  extUrlParams: {
                                      _x_ref_share_src: a
                                  }
                              });
                    if (r && r.path) {
                        var i = r.path.substr(1);
                        i = i.replace('ref_share_channel=message', 'ref_share_channel=shortLink');
                        return (0, t.ac)({
                            data: {
                                pageUrl: i,
                                pageTitle: r.title || ''
                            }
                        })
                            .then(function (e) {
                                var { result: a = {} } = void 0 === e ? {} : e;
                                var { shortLink: r } = a;
                                r
                                    ? (0, t.P)({
                                          data: r
                                      }).catch(t.e)
                                    : that.$showToast({
                                          title: '生成链接失败，请稍后重试'
                                      });
                            })
                            .catch(() => {
                                this.$showToast({
                                    title: '复制失败，请稍后重试'
                                });
                            });
                    }
                    this.$showToast({
                        title: '生成路径失败，请稍后重试'
                    });
                },
                lv: (0, t._)(function () {
                    var that = this;
                    var a = (0, t.k)(that, '$currentPage.pageProperties.page_sn') + '_subscription_outshortlink';
                    return (0, t.f)(
                        that.$baseRequest(
                            e(
                                e({}, t.ad),
                                {},
                                {
                                    data: {
                                        scene: 5,
                                        params: {
                                            user_no: that.$getCurrentUserNo(),
                                            _x_ref_share_src: a,
                                            ref_share_user_no: (0, t.ae)(),
                                            is_auto_subscribe: 1
                                        }
                                    }
                                }
                            )
                        ),
                        function (e) {
                            var a = (0, t.k)(e, 'result.scheme') || '';
                            a
                                ? (0, t.P)({
                                      data: a
                                  }).catch(t.e)
                                : that.$showToast({
                                      title: '生成链接失败，请稍后重试'
                                  });
                        }
                    );
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/x.js'
    }
);
require('./activityAsy/a/x.js');
