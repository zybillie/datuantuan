$gwx10_XC_22 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_22 || [];
        function gz$gwx10_XC_22_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_22_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_22_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_22_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '添加标签']);
                Z([3, 'be5']);
                Z([3, 'background-color: rgba(0,0,0,0.03)']);
                Z([3, 'handleSearch']);
                Z([3, 'ar4']);
                Z([3, '搜索标签']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'searchValue']]);
                Z([3, 'afs c8o']);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'baseLabelList']], [3, 'length']],
                    [
                        [2, '!'],
                        [[7], [3, 'searchValue']]
                    ]
                ]);
                Z([3, 'g2']);
                Z([[6], [[7], [3, 'userLabelList']], [3, 'length']]);
                Z([
                    [2, '!'],
                    [[7], [3, '$isGroupAdmin']]
                ]);
                Z([3, 'loadLabelList']);
                Z([[7], [3, 'hasMore']]);
                Z([[7], [3, 'loading']]);
                Z([3, 'transparent']);
                Z([3, '']);
                Z([3, 'width: 100%']);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, '$isGroupAdmin']]
                    ],
                    [
                        [2, '!'],
                        [[7], [3, 'searchValue']]
                    ]
                ]);
                Z([[7], [3, 'userLabelList']]);
                Z([3, 'index']);
                Z([3, 'handleLabelAdd']);
                Z([
                    a,
                    [3, 'f9 '],
                    [
                        [2, '?:'],
                        [[6], [[7], [3, 'item']], [3, 'using']],
                        [1, ''],
                        [1, 'blc']
                    ]
                ]);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'item']], [3, 'type']]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'type']],
                        [[6], [[7], [3, 'LIST_TYPE']], [3, 'USER']]
                    ],
                    [[7], [3, 'editMode']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'userLabelList']], [3, 'length']]
                    ],
                    [[7], [3, 'searchValue']]
                ]);
                Z([3, '138']);
                Z([[7], [3, 'showCreateDialog']]);
                Z([3, 'toggleCreateDialogShow']);
                Z([3, 'inner']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_22_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_22_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_22 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_22 = true;
        var x = ['./packageCreate/pages/addLabel/addLabel.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_22_1();
            var tCCB = _n('r');
            _rz(z, tCCB, 'style', 0, e, s, gg);
            var bECB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(tCCB, bECB);
            var oFCB = _n('v');
            _rz(z, oFCB, 'class', 2, e, s, gg);
            var xGCB = _mz(z, 'cq', ['backStyle', 3, 'bind:onSearch', 1, 'externalClass', 2, 'placeholder', 3, 'placeholderStyle', 4, 'searchValue', 5], [], e, s, gg);
            _(oFCB, xGCB);
            var oHCB = _n('v');
            _rz(z, oHCB, 'class', 9, e, s, gg);
            var fICB = _v();
            _(oHCB, fICB);
            if (_oz(z, 10, e, s, gg)) {
                fICB.wxVkey = 1;
            }
            var cJCB = _n('v');
            _rz(z, cJCB, 'class', 11, e, s, gg);
            var hKCB = _v();
            _(cJCB, hKCB);
            if (_oz(z, 12, e, s, gg)) {
                hKCB.wxVkey = 1;
                var cMCB = _v();
                _(hKCB, cMCB);
                if (_oz(z, 13, e, s, gg)) {
                    cMCB.wxVkey = 1;
                }
                cMCB.wxXCkey = 1;
            }
            var oNCB = _mz(z, 's', ['bind:loadMore', 14, 'hasMore', 1, 'loading', 2, 'noMoreBgColor', 3, 'noMoreText', 4, 'style', 5], [], e, s, gg);
            var lOCB = _v();
            _(oNCB, lOCB);
            if (_oz(z, 20, e, s, gg)) {
                lOCB.wxVkey = 1;
            }
            var aPCB = _v();
            _(oNCB, aPCB);
            var tQCB = function (bSCB, eRCB, oTCB, gg) {
                var oVCB = _mz(z, 'v', ['bindtap', 23, 'class', 1, 'data-index', 2, 'data-type', 3], [], bSCB, eRCB, gg);
                var fWCB = _v();
                _(oVCB, fWCB);
                if (_oz(z, 27, bSCB, eRCB, gg)) {
                    fWCB.wxVkey = 1;
                }
                fWCB.wxXCkey = 1;
                _(oTCB, oVCB);
                return oTCB;
            };
            aPCB.wxXCkey = 2;
            _2z(z, 21, tQCB, e, s, gg, aPCB, 'item', 'index', 'index');
            lOCB.wxXCkey = 1;
            _(cJCB, oNCB);
            var oLCB = _v();
            _(cJCB, oLCB);
            if (_oz(z, 28, e, s, gg)) {
                oLCB.wxVkey = 1;
            }
            hKCB.wxXCkey = 1;
            oLCB.wxXCkey = 1;
            _(oHCB, cJCB);
            fICB.wxXCkey = 1;
            _(oFCB, oHCB);
            _(tCCB, oFCB);
            var cXCB = _n('t');
            _rz(z, cXCB, 'deltaHeight', 29, e, s, gg);
            _(tCCB, cXCB);
            var hYCB = _n('t');
            _(tCCB, hYCB);
            var eDCB = _v();
            _(tCCB, eDCB);
            if (_oz(z, 30, e, s, gg)) {
                eDCB.wxVkey = 1;
                var oZCB = _mz(z, 'c', ['useDefaultBg', -1, 'bind:close', 31, 'closeType', 1], [], e, s, gg);
                _(eDCB, oZCB);
            }
            eDCB.wxXCkey = 1;
            eDCB.wxXCkey = 3;
            _(r, tCCB);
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
                g = '$gwx10_XC_22';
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
    $gwx10_XC_22();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/addLabel/addLabel.wxml'] = [$gwx10_XC_22, './packageCreate/pages/addLabel/addLabel.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/addLabel/addLabel.wxml'] = $gwx10_XC_22('./packageCreate/pages/addLabel/addLabel.wxml');
}
__wxRoute = 'packageCreate/pages/addLabel/addLabel';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/addLabel/addLabel.js';
define(
    'packageCreate/pages/addLabel/addLabel.js',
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
        var t = require('../../../c');
        var s = require('../../$/a5');
        var i = require('../../c');
        var l = {
            BASE: 1,
            USER: 2
        };
        (0, s.p)({
            mixins: [t.gf],
            pageProperties: i.aa,
            pageNumber: 1,
            unique: '',
            data: {
                LIST_TYPE: l,
                ADD_LIMIT: 2,
                searchValue: '',
                selectedList: [],
                hasMore: true,
                loading: false,
                editMode: false,
                showCreateDialog: false,
                inputValue: '',
                baseLabelList: [],
                userLabelList: []
            },
            onLoadNoLogin() {
                this.handleLabelCreate = (0, t.t)(this.handleLabelCreate);
                this.handleLabelDelete = (0, t.t)(this.handleLabelDelete);
            },
            onLoad: (0, t._)(function () {
                var that = this;
                t.J.listen(
                    100,
                    (0, t._)(function (a) {
                        var { labelList: s, unique: i } = a || {};
                        that.unique = i;
                        that.setData({
                            selectedList: s || []
                        });
                        that.loadLabelList({
                            showLoad: true
                        });
                        return (0, t.f)();
                    })
                );
                return (0, t.f)();
            }),
            onUnload() {
                t.J.cancel(100);
            },
            toggleCreateDialogShow() {
                this.setData({
                    showCreateDialog: !this.showCreateDialog
                });
            },
            toggleLabelManageAuth() {
                var { userLabelList: e = [], editMode: a } = this;
                if (e.some((e) => e.type === l.USER)) {
                    this.setData({
                        editMode: !a
                    });
                } else {
                    (0, t.h)({
                        title: '暂无可管理标签',
                        icon: 'none'
                    });
                }
            },
            handleLabelAdd(e) {
                var s;
                var i;
                var { index: n, type: r } = (0, t.g)(e);
                var { baseLabelList: u = [], userLabelList: o = [], selectedList: L = [] } = this;
                if (r === l.USER) {
                    (s = o), (i = 'userLabelList');
                } else {
                    (s = u), (i = 'baseLabelList');
                }
                var { labelName: b, using: h } = s[n];
                if (b) {
                    h
                        ? this.setData(
                              a(
                                  {
                                      selectedList: L.filter((e) => e !== b)
                                  },
                                  i + '[' + n + '].using',
                                  false
                              )
                          )
                        : L.length >= 2
                        ? (0, t.h)({
                              title: '最多只能添加2个标签',
                              icon: 'none'
                          })
                        : (L.push(b), this.setData(a(a({}, i + '[' + n + '].using', true), 'selectedList', L)));
                }
            },
            handleLabelRemove(e) {
                var { index: a } = (0, t.g)(e);
                var { baseLabelList: s = [], userLabelList: i = [], selectedList: l = [] } = this;
                var [n] = l.splice(a, 1);
                var r = s.findIndex((e) => e.labelName === n);
                var u = {
                    selectedList: l
                };
                if (r >= 0) {
                    u['baseLabelList[' + r + '].using'] = false;
                } else {
                    var o = i.findIndex((e) => e.labelName === n);
                    if (o > -1) {
                        u['userLabelList[' + o + '].using'] = false;
                    }
                }
                this.setData(u);
            },
            handleLabelInput(e) {
                var { value: a = '' } = (0, t.g)(e);
                this.setData({
                    inputValue: a
                });
            },
            handleSearch: (0, t.t)(function (e) {
                var { value: a } = (0, t.g)(e);
                this.setData({
                    searchValue: a,
                    hasMore: true
                });
                this.pageNumber = 1;
                this.loadLabelList();
            }),
            handleLabelCreate() {
                var { inputValue: a = '' } = this;
                if ((a = a.trim())) {
                    a.length > 10
                        ? (0, t.h)({
                              title: '标签不能超过10个字符',
                              icon: 'none'
                          })
                        : this.$baseRequest(
                              e(
                                  e({}, i.ab),
                                  {},
                                  {
                                      data: {
                                          label: a
                                      }
                                  }
                              )
                          ).then(() => {
                              this.toggleCreateDialogShow();
                              this.setData({
                                  inputValue: '',
                                  hasMore: true
                              });
                              this.pageNumber = 1;
                              this.loadLabelList();
                              (0, t.h)({
                                  title: '添加成功',
                                  icon: 'none'
                              });
                          });
                }
            },
            handleLabelDelete(a) {
                var { labelName: s } = (0, t.g)(a);
                this.$baseRequest(
                    e(
                        e({}, i.ac),
                        {},
                        {
                            data: {
                                label: s
                            }
                        }
                    )
                ).then(() => {
                    this.setData({
                        hasMore: true,
                        selectedList: this.selectedList.filter((e) => e !== s)
                    });
                    this.pageNumber = 1;
                    this.loadLabelList();
                    (0, t.h)({
                        title: '删除成功',
                        icon: 'none'
                    });
                });
            },
            loadLabelList: (0, t._)(function (a) {
                var { showLoad: s = false } = void 0 === a ? {} : a;
                var that = this;
                var { hasMore: r, loading: u, searchValue: o = '', selectedList: L = [] } = that;
                if (r && !u) {
                    if (s) {
                        (0, t.i)();
                    }
                    that.setData({
                        loading: true
                    });
                    return (0, t.G)(
                        (0, t.o)(
                            function () {
                                return (0, t.d)(
                                    function () {
                                        return o
                                            ? (0, t.f)(
                                                  that.$baseRequest(
                                                      e(
                                                          e({}, i.ad),
                                                          {},
                                                          {
                                                              data: {
                                                                  page_number: that.pageNumber,
                                                                  page_size: 100,
                                                                  keyword: o.trim()
                                                              }
                                                          }
                                                      )
                                                  ),
                                                  function (e) {
                                                      var { labelList: a = [] } = (e || {}).result || {};
                                                      a = a.map((e) => ({
                                                          labelName: e,
                                                          type: l.USER,
                                                          using: L.some((a) => a === e)
                                                      }));
                                                      that.setData({
                                                          userLabelList: (1 === that.pageNumber ? [] : that.userLabelList).concat(a),
                                                          hasMore: !!a.length,
                                                          loading: false
                                                      });
                                                      that.pageNumber++;
                                                  }
                                              )
                                            : (0, t.f)(
                                                  that.$baseRequest(
                                                      e(
                                                          e({}, i.ae),
                                                          {},
                                                          {
                                                              data: {
                                                                  page_number: that.pageNumber,
                                                                  page_size: 100
                                                              }
                                                          }
                                                      )
                                                  ),
                                                  function (a) {
                                                      var { predefinedLabels: t = [], labels: s = [] } = (a || {}).result || {};
                                                      var i = t.map((e) => ({
                                                          labelName: e,
                                                          type: l.BASE,
                                                          using: L.some((a) => a === e)
                                                      }));
                                                      var r = s.map((e) => ({
                                                          labelName: e,
                                                          type: l.USER,
                                                          using: L.some((a) => a === e)
                                                      }));
                                                      var u = {
                                                          userLabelList: (1 === that.pageNumber ? [] : that.userLabelList).concat(r)
                                                      };
                                                      if (1 === that.pageNumber) {
                                                          u.baseLabelList = i;
                                                      }
                                                      s.length
                                                          ? ((u = e(
                                                                e({}, u),
                                                                {},
                                                                {
                                                                    hasMore: true,
                                                                    loading: false
                                                                }
                                                            )),
                                                            that.pageNumber++)
                                                          : (u = e(
                                                                e({}, u),
                                                                {},
                                                                {
                                                                    hasMore: false,
                                                                    loading: false
                                                                }
                                                            ));
                                                      that.setData(u);
                                                  }
                                              );
                                    },
                                    function () {
                                        if (s) {
                                            (0, t.j)();
                                        }
                                    }
                                );
                            },
                            function () {
                                if (s) {
                                    (0, t.j)(true);
                                }
                            }
                        )
                    );
                }
            }),
            saveLabel() {
                var { selectedList: e } = this;
                t.J.trigger(101, {
                    labelList: e,
                    unique: this.unique
                });
                (0, t.dy)();
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/addLabel/addLabel.js'
    }
);
require('./packageCreate/pages/addLabel/addLabel.js');
