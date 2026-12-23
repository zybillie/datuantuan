$gwx3_XC_42 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_42 || [];
        function gz$gwx3_XC_42_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([[7], [3, 'show']]);
                Z([3, '转移会话']);
                Z([3, 'a9j']);
                Z([3, 'body']);
                Z([[7], [3, 'csUserNoList']]);
                Z([3, 'id']);
                Z([3, 't7']);
                Z([3, 'item']);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'a9k']);
                Z([
                    [2, '==='],
                    [[7], [3, 'selectIdx']],
                    [[7], [3, 'index']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_42_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_42 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_42 = true;
        var x = ['./mainAsy/a/bz.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_42_1();
            var oJM = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var cKM = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var oLM = _v();
            _(cKM, oLM);
            var lMM = function (tOM, aNM, ePM, gg) {
                var oRM = _mz(z, 'v', ['bind:tap', 7, 'class', 1, 'data-idx', 2, 'data-item', 3], [], tOM, aNM, gg);
                var oTM = _mz(z, 'a', ['src', 11, 'vClass', 1], [], tOM, aNM, gg);
                _(oRM, oTM);
                var xSM = _v();
                _(oRM, xSM);
                if (_oz(z, 13, tOM, aNM, gg)) {
                    xSM.wxVkey = 1;
                }
                xSM.wxXCkey = 1;
                _(ePM, oRM);
                return ePM;
            };
            oLM.wxXCkey = 4;
            _2z(z, 5, lMM, e, s, gg, oLM, 'item', 'index', 'id');
            _(oJM, cKM);
            _(r, oJM);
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
                g = '$gwx3_XC_42';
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
    $gwx3_XC_42();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/bz.wxml'] = [$gwx3_XC_42, './mainAsy/a/bz.wxml'];
} else {
    __wxAppCode__['mainAsy/a/bz.wxml'] = $gwx3_XC_42('./mainAsy/a/bz.wxml');
}
__wxRoute = 'mainAsy/a/bz';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/bz.js';
define(
    'mainAsy/a/bz.js',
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

        var t = require('../../c');
        require('../../n/bh/a');
        (0, t.p)({
            p: {
                show: [
                    2,
                    false,
                    function (t) {
                        if (t) {
                            this.init();
                        }
                    }
                ],
                userList: [4, []],
                hadSelectConvIdList: [4, []]
            },
            d: {
                csUserNoList: [],
                selectIdx: -1
            },
            m: {
                init: (0, t._)(function () {
                    var that = this;
                    that.s({
                        selectIdx: -1
                    });
                    return (0, t.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_chat/cs_manager/granted/role/list',
                                $e: true,
                                $c: true,
                                $s: true,
                                data: {
                                    roleTypes: [2]
                                }
                            })
                            .catch(),
                        function (t) {
                            var { result: s } = t;
                            var a = s && s.csManagerRoleMap ? s.csManagerRoleMap[2] : [];
                            that.s({
                                csUserNoList: a
                            });
                        }
                    );
                }),
                t7(e) {
                    var { idx: s } = (0, t.g)(e);
                    this.s({
                        selectIdx: s === this.selectIdx ? -1 : s
                    });
                },
                confirm: (0, t._)(function () {
                    var that = this;
                    var { selectIdx: s, csUserNoList: a, userList: n, hadSelectConvIdList: c } = that;
                    if (!(s < 0)) {
                        var r = a[s].userNo;
                        return (0, t.cf)(r)
                            ? that.$showToast({
                                  title: '无法将会话转移给自己',
                                  icon: 'none'
                              })
                            : (0, t.G)(
                                  (0, t.o)(
                                      function () {
                                          return (0, t.f)(
                                              that.$baseRequest({
                                                  url: '/api/ktt_chat/conv_transfer/manual_move_out_convs',
                                                  $e: true,
                                                  $c: true,
                                                  $s: true,
                                                  data: {
                                                      targetCsUserNo: r,
                                                      visitorUserNoList: n
                                                  }
                                              }),
                                              function (s) {
                                                  var { success: a } = s;
                                                  return (0, t.D)(function () {
                                                      if (a) {
                                                          return (0, t.f)(
                                                              (0, t.aj)({
                                                                  title: '转移成功',
                                                                  icon: 'none'
                                                              }),
                                                              function () {
                                                                  var s = (0, t.k)(that.$currentPage, 'pageProperties.page_name');
                                                                  'ktt_chat_detail' === s
                                                                      ? (that.t('closePanel'),
                                                                        t.J.cancel(270),
                                                                        t.J.listen(270, () => {
                                                                            that.t('transferChatSuccess', {
                                                                                hadSelectConvIdList: c
                                                                            });
                                                                            t.J.cancel(270);
                                                                        }),
                                                                        (0, t.dy)())
                                                                      : 'ktt_chat_center' === s &&
                                                                        (that.t('closePanel'),
                                                                        that.t('transferChatSuccess', {
                                                                            hadSelectConvIdList: c
                                                                        }));
                                                              }
                                                          );
                                                      }
                                                  });
                                              }
                                          );
                                      },
                                      function () {
                                          that.$showToast({
                                              title: '转移失败，请重试',
                                              icon: 'none'
                                          });
                                      }
                                  )
                              );
                    }
                }),
                handleClose() {
                    this.t('closePanel');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/bz.js'
    }
);
require('./mainAsy/a/bz.js');
