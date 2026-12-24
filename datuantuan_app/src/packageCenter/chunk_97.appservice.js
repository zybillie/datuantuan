$gwx8_XC_107 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_107 || [];
        function gz$gwx8_XC_107_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_107_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_107_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_107_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'set-water-mark-container']);
                Z([3, 'back']);
                Z([3, '批量水印设置']);
                Z([
                    [2, '!'],
                    [[7], [3, 'waterMarkEnable']]
                ]);
                Z(z[4]);
                Z([[7], [3, 'waterMarkText']]);
                Z([3, 'submitWaterMarkConfig']);
                Z([3, 'lf']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_107_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_107_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_107 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_107 = true;
        var x = ['./packageCenter/pages/setWaterMark/setWaterMark.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_107_1();
            var f71C = _n('r');
            _rz(z, f71C, 'style', 0, e, s, gg);
            var c81C = _n('v');
            _rz(z, c81C, 'class', 1, e, s, gg);
            var o01C = _mz(z, 'el', ['customBackHandle', -1, 'usePlace', -1, 'bindback', 2, 'title', 1], [], e, s, gg);
            _(c81C, o01C);
            var h91C = _v();
            _(c81C, h91C);
            if (_oz(z, 4, e, s, gg)) {
                h91C.wxVkey = 1;
            }
            var cA2C = _n('view');
            _rz(z, cA2C, 'hidden', 5, e, s, gg);
            var oB2C = _v();
            _(cA2C, oB2C);
            if (_oz(z, 6, e, s, gg)) {
                oB2C.wxVkey = 1;
            }
            var lC2C = _n('t');
            _(cA2C, lC2C);
            var aD2C = _mz(z, 'v', ['bind:tap', 7, 'class', 1], [], e, s, gg);
            var tE2C = _n('t');
            _(aD2C, tE2C);
            _(cA2C, aD2C);
            oB2C.wxXCkey = 1;
            _(c81C, cA2C);
            h91C.wxXCkey = 1;
            _(f71C, c81C);
            _(r, f71C);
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
                g = '$gwx8_XC_107';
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
    $gwx8_XC_107();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/setWaterMark/setWaterMark.wxml'] = [$gwx8_XC_107, './packageCenter/pages/setWaterMark/setWaterMark.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/setWaterMark/setWaterMark.wxml'] = $gwx8_XC_107('./packageCenter/pages/setWaterMark/setWaterMark.wxml');
}
__wxRoute = 'packageCenter/pages/setWaterMark/setWaterMark';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/setWaterMark/setWaterMark.js';
define(
    'packageCenter/pages/setWaterMark/setWaterMark.js',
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

        var e = require('../../../@babel/runtime/a');
        var t = require('../../../@babel/runtime/w');
        var a = require('../../../c');
        var r = require('../../$/a5');
        var i = require('../../$/e6');
        var n = require('../../$/fi');
        var o = require('../../$/az');
        var s = require('../../c');
        var l = require('../../$/kq');
        var h = (0, a.u)('wx/c44e');
        var c = '水印默认文案';
        var k = (0, a.hd)(
            h,
            (0, a.he)(
                t(
                    t(
                        {
                            text: c,
                            gravity: 'center'
                        },
                        i.B
                    ),
                    {},
                    {
                        dissolve: 24
                    }
                )
            )
        );
        var u = (0, a.hd)(
            h,
            (0, a.he)(
                t(
                    t(
                        {
                            text: c,
                            gravity: 'center',
                            batch: 1
                        },
                        i.B
                    ),
                    {},
                    {
                        degree: 325,
                        dissolve: 24
                    }
                )
            )
        );
        (0, r.p)({
            pageProperties: s.d2,
            data: {
                waterMarkText: '',
                waterMarkEnable: false,
                waterMarkType: null,
                centerWaterMark: k,
                batchWaterMark: u,
                initialEnableSet: null,
                WATER_MARK_TYPE_MAP: n.W,
                focus: false
            },
            modify: false,
            onActiveChange() {
                var { waterMarkEnable: e, initialEnableSet: t } = this;
                this.modify || (this.modify = true);
                this.$click({
                    page_el_sn: 4341455
                });
                var a = !e;
                this.setData(
                    {
                        waterMarkEnable: a
                    },
                    () => {
                        if (!a && t) {
                            this.submitWaterMarkConfig();
                        }
                    }
                );
            },
            onLoad() {
                this.getWaterMarkConfig();
            },
            getWaterMarkConfig() {
                (0, l.g)({
                    data: {
                        settingGroup: 8
                    },
                    noErrorToast: true,
                    auth: false
                })
                    .then((e) => {
                        var t = (0, a.k)(e || {}, 'result.waterMarkSetting.waterMarkText');
                        var r = (0, a.k)(e || {}, 'result.waterMarkSetting.waterMarkType');
                        var i = (0, a.k)(e || {}, 'result.waterMarkSetting.waterMarkEnable');
                        if (t) {
                            this.preloadWaterMark(t);
                            this.setData({
                                waterMarkText: t,
                                waterMarkType: r,
                                waterMarkEnable: i,
                                initialEnableSet: i
                            });
                        } else {
                            this.setData({
                                waterMarkEnable: true
                            });
                        }
                    })
                    .catch(a.e);
            },
            handleInput(e) {
                var { value: t } = (0, a.g)(e);
                this.preloadWaterMark(t.substring(0, 12));
                if (t && 12 === t.length) {
                    (0, a.h)({
                        title: '只支持输入12字以内的文字',
                        icon: 'none'
                    });
                }
                this.validateContainEmoji(t);
                this.modify || (this.modify = true);
                this.setData({
                    waterMarkText: t
                });
            },
            handleFocus() {
                this.setData({
                    focus: true
                });
            },
            validateContainEmoji: (e) =>
                !(0, o.i)(e) ||
                ((0, a.h)({
                    title: '输入不支持emoji',
                    icon: 'none'
                }),
                false),
            handleBlur(e) {
                var { value: t } = (0, a.g)(e);
                if (this.validateContainEmoji(t)) {
                    this.setData({
                        waterMarkText: t,
                        focus: false
                    });
                }
            },
            preloadWaterMark: (0, a.bV)(function (e) {
                this.setData({
                    preloadCenterMarkImg: e
                        ? (0, a.hd)(
                              h,
                              (0, a.he)(
                                  t(
                                      t(
                                          {
                                              text: e
                                          },
                                          i.B
                                      ),
                                      {},
                                      {
                                          gravity: 'center',
                                          dissolve: 46
                                      }
                                  )
                              )
                          )
                        : k,
                    preloadBatchWaterMarkImg: e
                        ? (0, a.hd)(
                              h,
                              (0, a.he)(
                                  t(
                                      t(
                                          {
                                              text: e,
                                              gravity: 'center',
                                              batch: 1
                                          },
                                          i.B
                                      ),
                                      {},
                                      {
                                          degree: 325,
                                          dissolve: 24
                                      }
                                  )
                              )
                          )
                        : u
                });
            }, 200),
            validateInputLen: (e) => !e || 12 !== e.length,
            handleSelect(e) {
                var { value: t } = (0, a.g)(e);
                this.modify || (this.modify = true);
                this.$click({
                    page_el_sn: t === n.W.CENTER ? 4341457 : 4341458
                });
                this.setData({
                    waterMarkType: t
                });
            },
            handleDelete() {
                setTimeout(() => {
                    this.setData({
                        focus: false,
                        waterMarkText: '',
                        centerWaterMark: k,
                        batchWaterMark: u
                    });
                }, 100);
            },
            submitWaterMarkConfig() {
                var that = this;
                var { waterMarkEnable: r, waterMarkText: i, waterMarkType: n } = this;
                this.$click({
                    page_el_sn: 4341460
                });
                if (this.validateContainEmoji(i)) {
                    var o = {
                        water_mark_enable: r
                    };
                    if (r) {
                        if (!i) {
                            return void (0, a.h)({
                                title: '请填写水印内容',
                                icon: 'none'
                            });
                        }
                        if (null === n) {
                            return void (0, a.h)({
                                title: '请选择水印类型',
                                icon: 'none'
                            });
                        }
                        o.water_mark_text = i;
                        o.water_mark_type = n;
                    }
                    (function (e) {
                        if (void 0 === e) {
                            e = {};
                        }
                        return (0, a.b)(
                            t(
                                t(
                                    {
                                        url: '/api/ktt_gateway/user/setting/common/modify',
                                        auth: false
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
                        data: o
                    }).then(
                        (0, a._)(function (t) {
                            (0, a.h)({
                                title: r ? '修改成功' : '关闭成功，所有图片均不带水印',
                                icon: 'none'
                            });
                            that.modify = false;
                            return (0, a.f)((0, a.cP)(1000), function () {
                                (0, a.dy)();
                            });
                        })
                    );
                }
            },
            back() {
                var that = this;
                this.modify
                    ? uni.showModal({
                          title: '退出后本次修改不会保存',
                          content: '',
                          showCancel: true,
                          cancelText: '确认退出',
                          cancelColor: '#000000',
                          confirmText: '保存',
                          confirmColor: '#3CC51F',
                          success: (0, a._)(function (t) {
                              t.confirm ? that.submitWaterMarkConfig() : (0, a.dy)();
                              return (0, a.f)();
                          })
                      })
                    : (0, a.dy)();
            },
            loadWaterMarkFromCache(t) {
                var { src: r, type: i } = (0, a.g)(t);
                var n = 'center' === i ? 'centerWaterMark' : 'batchWaterMark';
                this.setData(e({}, n, r));
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/setWaterMark/setWaterMark.js'
    }
);
require('./packageCenter/pages/setWaterMark/setWaterMark.js');
