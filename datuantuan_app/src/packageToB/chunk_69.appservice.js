$gwx7_XC_80 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_80 || [];
        function gz$gwx7_XC_80_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_80_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_80_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_80_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '已下单用户']);
                Z([3, 'orderUserAnalysisImprLogger']);
                Z([3, 'ca2']);
                Z([3, 'getUsers']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'pending']]);
                Z([3, 'transparent']);
                Z([3, '']);
                Z([1, 200]);
                Z([[7], [3, 'userList']]);
                Z([3, 'index']);
                Z([3, 'ack']);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'gl9']);
                Z([[6], [[7], [3, 'item']], [3, 'userNo']]);
                Z([3, 'fgx']);
                Z([3, 'ahj']);
                Z([[6], [[7], [3, 'item']], [3, 'remark']]);
                Z([[6], [[7], [3, 'item']], [3, 'vipTagImg']]);
                Z([3, 'goToChat']);
                Z(z[15]);
                Z([3, 'adp']);
                Z([[12], [[6], [[7], [3, 'imgUtil']], [3, 'getCDNImgURL']], [[5], [1, 'wx/100e']]]);
                Z([3, 'dl']);
                Z([[6], [[7], [3, 'item']], [3, 'visitCount']]);
                Z(z[25]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'firstLoaded']],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'userList']], [3, 'length']]
                    ]
                ]);
                Z([3, '暂无数据']);
                Z([3, 'default']);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_80_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_80_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_80 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_80 = true;
        var x = ['./packageToB/pages/incomeStatisticUser/incomeStatisticUser.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_80_1();
            var cDHC = _n('r');
            _rz(z, cDHC, 'style', 0, e, s, gg);
            var oFHC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cDHC, oFHC);
            var cGHC = _mz(z, 'e', ['bind:onImpr', 2, 'observerClass', 1], [], e, s, gg);
            _(cDHC, cGHC);
            var oHHC = _mz(z, 's', ['bind:loadMore', 4, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'rootMargin', 5], [], e, s, gg);
            var lIHC = _v();
            _(oHHC, lIHC);
            var aJHC = function (eLHC, tKHC, bMHC, gg) {
                var xOHC = _n('v');
                _rz(z, xOHC, 'class', 12, eLHC, tKHC, gg);
                var oPHC = _mz(z, 'bv', ['avatarUrl', 13, 'externalClass', 1, 'userNo', 2], [], eLHC, tKHC, gg);
                _(xOHC, oPHC);
                var fQHC = _n('v');
                _rz(z, fQHC, 'class', 16, eLHC, tKHC, gg);
                var cRHC = _n('v');
                _rz(z, cRHC, 'class', 17, eLHC, tKHC, gg);
                var hSHC = _v();
                _(cRHC, hSHC);
                if (_oz(z, 18, eLHC, tKHC, gg)) {
                    hSHC.wxVkey = 1;
                }
                var oTHC = _v();
                _(cRHC, oTHC);
                if (_oz(z, 19, eLHC, tKHC, gg)) {
                    oTHC.wxVkey = 1;
                }
                var cUHC = _mz(z, 'g', ['catch:tap', 20, 'data-user-no', 1, 'externalClass', 2, 'src', 3], [], eLHC, tKHC, gg);
                _(cRHC, cUHC);
                hSHC.wxXCkey = 1;
                oTHC.wxXCkey = 1;
                _(fQHC, cRHC);
                var oVHC = _n('v');
                _rz(z, oVHC, 'class', 24, eLHC, tKHC, gg);
                var lWHC = _v();
                _(oVHC, lWHC);
                if (_oz(z, 25, eLHC, tKHC, gg)) {
                    lWHC.wxVkey = 1;
                }
                var aXHC = _v();
                _(oVHC, aXHC);
                if (_oz(z, 26, eLHC, tKHC, gg)) {
                    aXHC.wxVkey = 1;
                }
                lWHC.wxXCkey = 1;
                aXHC.wxXCkey = 1;
                _(fQHC, oVHC);
                _(xOHC, fQHC);
                _(bMHC, xOHC);
                return bMHC;
            };
            lIHC.wxXCkey = 4;
            _2z(z, 10, aJHC, e, s, gg, lIHC, 'item', 'index', 'index');
            _(cDHC, oHHC);
            var hEHC = _v();
            _(cDHC, hEHC);
            if (_oz(z, 27, e, s, gg)) {
                hEHC.wxVkey = 1;
                var tYHC = _mz(z, 'bw', ['hintText', 28, 'type', 1], [], e, s, gg);
                _(hEHC, tYHC);
            }
            var eZHC = _n('t');
            _(cDHC, eZHC);
            hEHC.wxXCkey = 1;
            hEHC.wxXCkey = 3;
            _(r, cDHC);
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
                g = '$gwx7_XC_80';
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
    $gwx7_XC_80();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/incomeStatisticUser/incomeStatisticUser.wxml'] = [$gwx7_XC_80, './packageToB/pages/incomeStatisticUser/incomeStatisticUser.wxml'];
} else {
    __wxAppCode__['packageToB/pages/incomeStatisticUser/incomeStatisticUser.wxml'] = $gwx7_XC_80('./packageToB/pages/incomeStatisticUser/incomeStatisticUser.wxml');
}
__wxRoute = 'packageToB/pages/incomeStatisticUser/incomeStatisticUser';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/incomeStatisticUser/incomeStatisticUser.js';
define(
    'packageToB/pages/incomeStatisticUser/incomeStatisticUser.js',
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
        var a = require('../../../@babel/runtime/a');
        var s = require('../../../c');
        var t = require('../../$/a5');
        var r = require('../../c');
        var i = a(a(a({}, r.aO.NEW, '第一次参与跟团用户'), r.aO.OLD, '已多次参与跟团用户'), r.aO.RETURN, '上一次跟团在30天之前的用户');
        (0, t.p)({
            pageProperties: r.aP,
            pullId: 1,
            data: {
                pending: false,
                hasMore: true,
                userList: [],
                USER_TYPE: r.aO,
                userDesc: i[r.aO.NEW],
                selectedTab: r.aO.NEW
            },
            onLoad() {
                var { collection_activity_no: e, type: a } = this.$query;
                var s = parseInt(a, 10);
                this.params = {
                    type: s,
                    collectionActivityNo: e
                };
                this.setData({
                    userDesc: i[s],
                    selectedTab: s
                });
                this.getUsers();
            },
            switchTopTab(e) {
                var { type: a } = (0, s.g)(e);
                this.pullId = 1;
                this.setData({
                    hasMore: true,
                    userDesc: i[a],
                    selectedTab: a,
                    firstLoaded: false
                });
                this.getUsers();
                this.orderUserAnalysisClickLogger(a);
            },
            getUsers: (0, s._)(function () {
                var that = this;
                if (that.pullId && !that.pending) {
                    var { collectionActivityNo: t } = that.params || {};
                    var { selectedTab: i } = that;
                    return t && i
                        ? (that.setData({
                              pending: true
                          }),
                          (0, s.f)(
                              that
                                  .$baseRequest(
                                      e(
                                          e({}, r.aR),
                                          {},
                                          {
                                              convertRequestToSnake: true,
                                              data: {
                                                  type: i,
                                                  activityNo: t,
                                                  pullId: that.pullId,
                                                  size: 10
                                              }
                                          }
                                      )
                                  )
                                  .catch(s.e),
                              function (e) {
                                  if (e) {
                                      var { nxPullId: s, list: t } = e;
                                      var i = 1 === that.pullId;
                                      that.pullId = s;
                                      var l = t.map(r.aQ);
                                      that.setData({
                                          hasMore: !!s,
                                          userList: (i ? [] : that.userList).concat(l),
                                          pending: false,
                                          firstLoaded: true
                                      });
                                  } else {
                                      that.setData({
                                          pending: false
                                      });
                                  }
                              }
                          ))
                        : void 0;
                }
            }),
            getOrderUserAnalysisLogParams(e) {
                if (void 0 === e) {
                    e = r.aO.NEW;
                }
                var a = 3432421;
                switch (e) {
                    case r.aO.NEW:
                        a = 3432452;
                        break;
                    case r.aO.OLD:
                        a = 3432451;
                        break;
                    case r.aO.RETURN:
                        a = 3432450;
                }
                return a;
            },
            orderUserAnalysisImprLogger() {
                var { USER_TYPE: e = {} } = this;
                Object.values(e).forEach((e) => {
                    this.$impr({
                        page_el_sn: this.getOrderUserAnalysisLogParams(e)
                    });
                });
            },
            orderUserAnalysisClickLogger(e) {
                if (void 0 === e) {
                    e = r.aO.NEW;
                }
                this.$click({
                    page_el_sn: this.getOrderUserAnalysisLogParams(e)
                });
            },
            goToChat(e) {
                var { userNo: a } = (0, s.g)(e);
                (0, s.Y)({
                    toUserNo: a
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/incomeStatisticUser/incomeStatisticUser.js'
    }
);
require('./packageToB/pages/incomeStatisticUser/incomeStatisticUser.js');
