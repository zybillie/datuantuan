$gwx15_XC_22 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_22 || [];
        function gz$gwx15_XC_22_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_22_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_22_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_22_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    a,
                    [
                        [2, '?:'],
                        [[7], [3, 'codeNo']],
                        [1, '修改'],
                        [1, '新建']
                    ],
                    [3, '渠道订阅码']
                ]);
                Z([3, 'fk6']);
                Z([3, 'right']);
                Z([3, 'handleCodeType']);
                Z([3, 'fk9']);
                Z([[6], [[7], [3, 'CODE_TYPE']], [3, 'CAPTAIN']]);
                Z([[7], [3, 'isModify']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'codeType']],
                    [[6], [[7], [3, 'CODE_TYPE']], [3, 'CAPTAIN']]
                ]);
                Z(z[4]);
                Z(z[5]);
                Z([[6], [[7], [3, 'CODE_TYPE']], [3, 'TOPIC']]);
                Z(z[7]);
                Z([
                    [2, '==='],
                    [[7], [3, 'codeType']],
                    [[6], [[7], [3, 'CODE_TYPE']], [3, 'TOPIC']]
                ]);
                Z(z[13]);
                Z([3, 'd8v']);
                Z([3, 'wx/30f7']);
                Z([3, 'att']);
                Z([[6], [[7], [3, 'userInfo']], [3, 'avatar']]);
                Z([3, 'h']);
                Z([3, 'wx/6aba.png']);
                Z([3, 'fla']);
                Z([3, '138']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_22_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_22_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_22 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_22 = true;
        var x = ['./packageOther/pages/createChannelSubscribe/createChannelSubscribe.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_22_1();
            var c5U = _n('r');
            _rz(z, c5U, 'style', 0, e, s, gg);
            var o6U = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(c5U, o6U);
            var l7U = _n('v');
            _rz(z, l7U, 'class', 2, e, s, gg);
            var t9U = _n('v');
            _rz(z, t9U, 'class', 3, e, s, gg);
            var e0U = _mz(z, 'v', ['bindtap', 4, 'class', 1, 'data-type', 2], [], e, s, gg);
            var bAV = _mz(z, 'm', ['disabled', 7, 'select', 1], [], e, s, gg);
            _(e0U, bAV);
            _(t9U, e0U);
            var oBV = _mz(z, 'v', ['bindtap', 9, 'class', 1, 'data-type', 2], [], e, s, gg);
            var xCV = _mz(z, 'm', ['disabled', 12, 'select', 1], [], e, s, gg);
            _(oBV, xCV);
            _(t9U, oBV);
            _(l7U, t9U);
            var a8U = _v();
            _(l7U, a8U);
            if (_oz(z, 14, e, s, gg)) {
                a8U.wxVkey = 1;
            }
            a8U.wxXCkey = 1;
            _(c5U, l7U);
            var oDV = _n('v');
            _rz(z, oDV, 'class', 15, e, s, gg);
            var fEV = _mz(z, 'a', ['src', 16, 'vClass', 1], [], e, s, gg);
            _(oDV, fEV);
            var cFV = _mz(z, 'a', ['src', 18, 'vClass', 1], [], e, s, gg);
            _(oDV, cFV);
            var hGV = _mz(z, 'a', ['src', 20, 'vClass', 1], [], e, s, gg);
            _(oDV, hGV);
            _(c5U, oDV);
            var oHV = _n('t');
            _rz(z, oHV, 'deltaHeight', 22, e, s, gg);
            _(c5U, oHV);
            var cIV = _n('t');
            _(c5U, cIV);
            _(r, c5U);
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
                g = '$gwx15_XC_22';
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
    $gwx15_XC_22();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/createChannelSubscribe/createChannelSubscribe.wxml'] = [
        $gwx15_XC_22,
        './packageOther/pages/createChannelSubscribe/createChannelSubscribe.wxml'
    ];
} else {
    __wxAppCode__['packageOther/pages/createChannelSubscribe/createChannelSubscribe.wxml'] = $gwx15_XC_22(
        './packageOther/pages/createChannelSubscribe/createChannelSubscribe.wxml'
    );
}
__wxRoute = 'packageOther/pages/createChannelSubscribe/createChannelSubscribe';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/createChannelSubscribe/createChannelSubscribe.js';
define(
    'packageOther/pages/createChannelSubscribe/createChannelSubscribe.js',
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
        var i = require('../../$/a5');
        var a = require('../../c');
        var o = require('../../$/ld');
        var n = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g;
        var c = {
            CAPTAIN: 1,
            TOPIC: 2
        };
        (0, i.p)({
            pageProperties: a.ar,
            data: {
                userInfo: {
                    avatar: '',
                    nickName: ''
                },
                channelName: '',
                codeNo: '',
                fmtNickName: '',
                activityTopicTitle: '',
                activityTopicNo: '',
                codeType: c.CAPTAIN,
                CODE_TYPE: c,
                isModify: false
            },
            onLoad() {
                var { code_no: e } = this.$query;
                this.setData({
                    fmtNickName: this.getMaxStringEmojiByOne(this.userInfo.nickName, 11),
                    isModify: !!e
                });
                if (e) {
                    this.querySubscribeCodeDetail(e);
                }
            },
            querySubscribeCodeDetail: (0, t._)(function (i) {
                var o;
                var that = this;
                return (0, t.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, a.k),
                                {},
                                {
                                    data: {
                                        code_no: i
                                    }
                                }
                            )
                        )
                        .catch(t.e),
                    function (e) {
                        if (null === (o = null == e ? void 0 : e.result) || void 0 === o ? void 0 : o.codeInfo) {
                            var { activityTopicTitle: t, activityTopicNo: a, codeName: c, codeType: s } = e.result.codeInfo;
                            that.setData({
                                codeNo: i,
                                activityTopicTitle: t,
                                activityTopicNo: a,
                                channelName: c,
                                codeType: s
                            });
                        }
                    }
                );
            }),
            getWithEmojiLen(e) {
                var { len: t, emojisLen: i, valMatch: a, value: o } = e;
                var n = t - i;
                if (a && a.length > 0 && o) {
                    var c = Array.from(o);
                    a.forEach((e) => {
                        var i = c.findIndex((t) => t === e);
                        c[i] = '';
                        if (i + 1 > t) {
                            n--;
                        }
                    });
                }
                return n + 2 * i;
            },
            getMaxStringEmojiByOne(e, t) {
                var i = e.match(n);
                var a = i ? i.length : 0;
                var o = this.getWithEmojiLen({
                    len: t,
                    emojisLen: a
                });
                return e.length > o
                    ? e.substring(
                          0,
                          this.getWithEmojiLen({
                              len: t - 2,
                              emojisLen: a,
                              valMatch: i,
                              value: e
                          })
                      ) + '...'
                    : e;
            },
            handleChanngeInput(e) {
                var { value: i = '' } = (0, t.g)(e);
                if (i.length > 15) {
                    this.$showToast({
                        icon: 'none',
                        title: '最多展示15个字符'
                    });
                }
                this.setData({
                    channelName: (0, t.eK)(i, 15)
                });
            },
            handleConfirm: (0, t._)(function () {
                var that = this;
                var { isModify: n, channelName: s, codeNo: r, activityTopicNo: l, codeType: h } = that;
                if (!s) {
                    return that.$showToast({
                        icon: 'none',
                        title: '渠道名称不能为空'
                    });
                }
                if (n || h !== c.TOPIC || l) {
                    var v = a.as;
                    var d = {
                        codeName: s
                    };
                    n
                        ? ((v = a.at),
                          Object.assign(d, {
                              codeNo: r
                          }))
                        : Object.assign(d, {
                              codeNo: r,
                              activityTopicNo: l,
                              codeType: h
                          });
                    return (0, t.f)(
                        that
                            .$baseRequest(
                                e(
                                    e({}, v),
                                    {},
                                    {
                                        data: d
                                    }
                                )
                            )
                            .catch(t.e),
                        function (e) {
                            var { success: a = false, result: { codeInfo: c = {} } = {} } = e || {};
                            if (a) {
                                n
                                    ? (that.$eventChannel.emit(289, c),
                                      that.$showToast({
                                          icon: 'none',
                                          title: '修改成功'
                                      }))
                                    : that.$showToast({
                                          icon: 'none',
                                          title: '新建成功'
                                      });
                                (0, o.n)({
                                    url: t.L.channelSubscribe
                                });
                            }
                        }
                    );
                }
                that.$showToast({
                    title: '请选择投放的专题'
                });
            }),
            handleNavToTopic() {
                var { isModify: e, activityTopicNo: i } = this;
                e
                    ? (0, t.O)({
                          url: t.L.topicActivity,
                          params: {
                              activityTopicNo: i
                          }
                      })
                    : (this.$eventChannel.cancel(263),
                      this.$eventChannel.emitPromise(263, {
                          isTopicActivity: true,
                          activityNoList: i ? [i] : []
                      }),
                      this.$eventChannel.cancel(264),
                      this.$eventChannel.once(264, (e) => {
                          var { activityList: t = [] } = e;
                          var i = t[0];
                          if (i) {
                              this.setData({
                                  activityTopicNo: i.activityTopicNo,
                                  activityTopicTitle: i.title
                              });
                          }
                      }),
                      (0, t.O)({
                          url: t.L.crmSelectActivity
                      }));
            },
            handleCodeType(e) {
                var { type: i } = (0, t.g)(e);
                var { isModify: a, codeType: o } = this;
                a ||
                    o == i ||
                    this.setData({
                        codeType: i
                    });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/createChannelSubscribe/createChannelSubscribe.js'
    }
);
require('./packageOther/pages/createChannelSubscribe/createChannelSubscribe.js');
