$gwx4_XC_4 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_4 || [];
        function gz$gwx4_XC_4_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_4_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_4_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_4_1 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'hide']);
                Z([[7], [3, 'show']]);
                Z([3, 'bk6']);
                Z([3, 'body']);
                Z([3, 'ble']);
                Z([[6], [[7], [3, 'baseLabelList']], [3, 'length']]);
                Z([3, 'g2']);
                Z([[6], [[7], [3, 'userLabelList']], [3, 'length']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'readOnly']]
                ]);
                Z(z[8]);
                Z([[7], [3, 'userLabelList']]);
                Z([3, 'index']);
                Z([3, 'onAddLabel']);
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
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[6], [[7], [3, 'item']], [3, 'type']],
                        [[6], [[7], [3, 'LIST_TYPE']], [3, 'USER']]
                    ],
                    [[7], [3, 'editMode']]
                ]);
                Z([[7], [3, 'isShowCreateDialog']]);
                Z([3, 'hideCreateDialog']);
                Z([3, 'inner']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_4_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_4_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_4 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_4 = true;
        var x = ['./activityAsy/a/b/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_4_1();
            var c3B = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1], [], e, s, gg);
            var o4B = _mz(z, 'v', ['class', 2, 'slot', 1], [], e, s, gg);
            var l5B = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 4], [], e, s, gg);
            var a6B = _v();
            _(l5B, a6B);
            if (_oz(z, 5, e, s, gg)) {
                a6B.wxVkey = 1;
            }
            var t7B = _n('v');
            _rz(z, t7B, 'class', 6, e, s, gg);
            var e8B = _v();
            _(t7B, e8B);
            if (_oz(z, 7, e, s, gg)) {
                e8B.wxVkey = 1;
                var o0B = _v();
                _(e8B, o0B);
                if (_oz(z, 8, e, s, gg)) {
                    o0B.wxVkey = 1;
                }
                o0B.wxXCkey = 1;
            }
            var b9B = _v();
            _(t7B, b9B);
            if (_oz(z, 9, e, s, gg)) {
                b9B.wxVkey = 1;
            }
            var xAC = _v();
            _(t7B, xAC);
            var oBC = function (cDC, fCC, hEC, gg) {
                var cGC = _mz(z, 'v', ['bindtap', 12, 'class', 1, 'data-index', 2], [], cDC, fCC, gg);
                var oHC = _v();
                _(cGC, oHC);
                if (_oz(z, 15, cDC, fCC, gg)) {
                    oHC.wxVkey = 1;
                }
                oHC.wxXCkey = 1;
                _(hEC, cGC);
                return hEC;
            };
            xAC.wxXCkey = 2;
            _2z(z, 10, oBC, e, s, gg, xAC, 'item', 'index', 'index');
            e8B.wxXCkey = 1;
            b9B.wxXCkey = 1;
            _(l5B, t7B);
            a6B.wxXCkey = 1;
            _(o4B, l5B);
            var lIC = _n('t');
            _(o4B, lIC);
            _(c3B, o4B);
            _(r, c3B);
            var o2B = _v();
            _(r, o2B);
            if (_oz(z, 16, e, s, gg)) {
                o2B.wxVkey = 1;
                var aJC = _mz(z, 'c', ['useDefaultBg', -1, 'bind:close', 17, 'closeType', 1], [], e, s, gg);
                _(o2B, aJC);
            }
            o2B.wxXCkey = 1;
            o2B.wxXCkey = 3;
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
                g = '$gwx4_XC_4';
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
    $gwx4_XC_4();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/b/a.wxml'] = [$gwx4_XC_4, './activityAsy/a/b/a.wxml'];
} else {
    __wxAppCode__['activityAsy/a/b/a.wxml'] = $gwx4_XC_4('./activityAsy/a/b/a.wxml');
}
__wxRoute = 'activityAsy/a/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/b/a.js';
define(
    'activityAsy/a/b/a.js',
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
        var a = {
            BASE: 1,
            USER: 2
        };
        (0, t.p)({
            b: [t.s],
            p: {
                show: [2, false],
                imageContentList: [4, []],
                imageContentMap: [3, {}],
                readOnly: [2, false],
                MediaType: [3, {}],
                scene: [0, ''],
                textLength: [1, 10],
                isActivityLabel: [2, false]
            },
            d: {
                LIST_TYPE: a,
                ADD_LIMIT: 5,
                currentList: [],
                editMode: false,
                isShowCreateDialog: false,
                content: '',
                baseLabelList: [],
                userLabelList: []
            },
            labelMap: {},
            lifetimes: {
                attached() {
                    this.labelMap || (this.labelMap = {});
                    this.LIST_TYPE = a;
                    var e = this.getImageContent();
                    if (e) {
                        var t = [];
                        (e.contentList || []).forEach((e) => {
                            if (this.labelMap[e]) {
                                this.labelMap[e].using = true;
                            } else {
                                this.labelMap[e] = {
                                    labelName: e,
                                    using: true
                                };
                            }
                            t.push(this.labelMap[e]);
                        });
                        this.s({
                            currentList: t
                        });
                    }
                    this.queryLabelList();
                }
            },
            m: {
                getImageContent() {
                    var { imageContentList: e, imageContentMap: t, MediaType: a } = this;
                    if (e && e.length) {
                        var i = e.find((e) => t[e].type === a.LABEL);
                        return t[i];
                    }
                },
                queryLabelList: (0, t._)(function () {
                    var that = this;
                    (0, t.i)();
                    return (0, t.f)(that._overWriteGetTotalList().catch(t.e), function (a) {
                        var { baseLabelList: i, userLabelList: l } = a || [];
                        that.s({
                            baseLabelList: i,
                            userLabelList: l
                        });
                        (0, t.j)();
                    });
                }),
                hide() {
                    this.t('close');
                },
                toggleEditMode() {
                    if (this.userLabelList.filter((e) => e.type === a.USER).length <= 0) {
                        (0, t.h)({
                            title: '暂无可管理标签',
                            icon: 'none'
                        });
                        return void this.s({
                            editMode: false
                        });
                    }
                    this.s({
                        editMode: !this.editMode
                    });
                },
                onDelLabel: (0, t.t)(
                    (0, t._)(function (e) {
                        var that = this;
                        var { labelName: i } = (0, t.g)(e);
                        (0, t.i)();
                        return (0, t.f)(that._overWriteDeleteLabel(i).catch(t.e), function () {
                            (0, t.j)();
                            that.labelMap[i].using = false;
                            that.s({
                                currentList: that.currentList.filter((e) => e.labelName !== i)
                            });
                            that.queryLabelList();
                        });
                    })
                ),
                showCreateDialog() {
                    this.s({
                        isShowCreateDialog: true
                    });
                },
                hideCreateDialog() {
                    this.s({
                        content: '',
                        isShowCreateDialog: false
                    });
                },
                submit: (0, t.t)(
                    (0, t._)(function () {
                        var that = this;
                        var { textLength: a, content: i } = that;
                        if (i && !(i.length > a)) {
                            (0, t.i)();
                            return (0, t.f)(that._overWriteCreateLabel(that.content).catch(t.e), function (a) {
                                that.hideCreateDialog();
                                (0, t.j)();
                                if (a) {
                                    that.queryLabelList();
                                }
                            });
                        }
                        (0, t.h)({
                            title: i ? '标签字数不能超过' + a + '个' : '请输入标签名称',
                            icon: 'none'
                        });
                    })
                ),
                onAddLabel(i) {
                    var { index: l, type: s } = (0, t.g)(i);
                    var { userLabelList: r = [], baseLabelList: n = [], currentList: b = [] } = this;
                    var L = ((s === a.BASE ? n : r)[l] || {}).labelName;
                    if (L && this.labelMap[L]) {
                        if (this.labelMap[L].using) {
                            var u = b.findIndex((e) => e.labelName === L);
                            if (u > -1) {
                                this.onRemoveLabel(i, u);
                            }
                        } else if (b.length >= 5) {
                            (0, t.h)({
                                title: '最多只能添加5个标签',
                                icon: 'none'
                            });
                        } else {
                            this.labelMap[L].using = true;
                            b.push(this.labelMap[L]);
                            var h = {};
                            s === a.BASE ? (h.baseLabelList = n.map((e) => this.labelMap[e.labelName])) : (h.userLabelList = r.map((e) => this.labelMap[e.labelName]));
                            this.s(
                                e(
                                    {
                                        currentList: b
                                    },
                                    h
                                )
                            );
                        }
                    }
                },
                onRemoveLabel(i, l) {
                    var s = l > -1 ? l : (0, t.g)(i, 'index');
                    var { userLabelList: r = [], baseLabelList: n = [], currentList: b = [] } = this;
                    var L = b[s] || {};
                    var { type: u, labelName: h } = L;
                    if (h && this.labelMap[h]) {
                        this.labelMap[h].using = false;
                        b.splice(s, 1);
                        var o = {};
                        u === a.BASE ? (o.baseLabelList = n.map((e) => this.labelMap[e.labelName])) : (o.userLabelList = r.map((e) => this.labelMap[e.labelName]));
                        this.s(
                            e(
                                e({}, o),
                                {},
                                {
                                    currentList: b
                                }
                            )
                        );
                    }
                },
                submitLabel() {
                    var { currentList: e } = this;
                    var a = this.getImageContent();
                    this.t('onSelected', {
                        labelList: e.map((e) => e.labelName),
                        unique: (0, t.k)(a || {}, 'unique')
                    });
                    this.hide();
                },
                handleLabelMap(e) {
                    var t = e.labelName || '';
                    this.labelMap[t] ? (this.labelMap[t].type = e.type) : (this.labelMap[t] = e);
                    return this.labelMap[t];
                },
                _overWriteGetTotalList: (0, t._)(function () {
                    var that = this;
                    return that.isActivityLabel
                        ? (0, t.f)(
                              that.$baseRequest({
                                  url: '/api/ktt_group/activity_label/query_label_list',
                                  $c: true
                              }),
                              function (t) {
                                  var i = t.result || {};
                                  var { baseLabelList: l = [], userLabelList: s = [] } = i;
                                  return {
                                      baseLabelList: l.map((t) =>
                                          that.handleLabelMap(
                                              e(
                                                  e({}, t),
                                                  {},
                                                  {
                                                      type: that.LIST_TYPE.BASE
                                                  }
                                              )
                                          )
                                      ),
                                      userLabelList: s.map((t) =>
                                          that.handleLabelMap(
                                              e(
                                                  e({}, t),
                                                  {},
                                                  {
                                                      type: that.LIST_TYPE.USER
                                                  }
                                              )
                                          )
                                      )
                                  };
                              }
                          )
                        : (0, t.f)(
                              that.$baseRequest({
                                  url: '/api/ktt_gateway/user/setting/self_label/material/query',
                                  $c: true,
                                  data: {
                                      scene: that.scene || ''
                                  }
                              }),
                              function (t) {
                                  var i = t.result || {};
                                  var { labels: l = [] } = i;
                                  return l.reduce(
                                      (t, i) => {
                                          var l = that.handleLabelMap(
                                              e(
                                                  e({}, i),
                                                  {},
                                                  {
                                                      labelName: i.text,
                                                      type: i.isDefault ? that.LIST_TYPE.BASE : that.LIST_TYPE.USER
                                                  }
                                              )
                                          );
                                          i.isDefault ? t.baseLabelList.push(l) : t.userLabelList.push(l);
                                          return t;
                                      },
                                      {
                                          baseLabelList: [],
                                          userLabelList: []
                                      }
                                  );
                              }
                          );
                }),
                _overWriteCreateLabel: (0, t._)(function (e) {
                    var that = this;
                    return that.isActivityLabel
                        ? that.$baseRequest({
                              url: '/api/ktt_group/activity_label/create_label',
                              $c: true,
                              data: {
                                  label_name: e
                              }
                          })
                        : that.$baseRequest({
                              url: '/api/ktt_gateway/user/setting/self_label/material/add',
                              $c: true,
                              data: {
                                  text: e,
                                  scene: that.scene || ''
                              }
                          });
                }),
                _overWriteDeleteLabel: (0, t._)(function (e) {
                    var that = this;
                    return that.isActivityLabel
                        ? that.$baseRequest({
                              url: '/api/ktt_group/activity_label/delete_label',
                              $c: true,
                              data: {
                                  label_name: e
                              }
                          })
                        : that.$baseRequest({
                              url: '/api/ktt_gateway/user/setting/self_label/material/del',
                              $c: true,
                              data: {
                                  text: e,
                                  scene: that.scene || ''
                              }
                          });
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/b/a.js'
    }
);
require('./activityAsy/a/b/a.js');
