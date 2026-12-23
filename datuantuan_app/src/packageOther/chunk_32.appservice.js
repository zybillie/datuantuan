$gwx15_XC_26 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_26 || [];
        function gz$gwx15_XC_26_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_26_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_26_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_26_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_26_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_26_1;
        }
        function gz$gwx15_XC_26_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_26_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_26_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_26_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'flc']);
                Z([3, '编辑分组']);
                Z([3, 'showEditGroupAction']);
                Z([3, 'a1a']);
                Z([3, 'wx/f2cb.png']);
                Z([3, 'co1']);
                Z([[7], [3, 'quickReplyGroupVolist']]);
                Z([3, '*this']);
                Z([[6], [[7], [3, 'item']], [3, 'groupId']]);
                Z([[7], [3, 'editGroupShow']]);
                Z([3, 'closeEditGroupAction']);
                Z([3, 'refreshGroup']);
                Z(z[11]);
                Z([[7], [3, 'isModify']]);
                Z([[7], [3, 'selectedGroup']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_26_2);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_26_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_26 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_26 = true;
        var x = ['./packageOther/pages/editGroup/a/a.wxml', './packageOther/pages/editGroup/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_26_1();
            var tQY = _n('c');
            _rz(z, tQY, 'bind:close', 0, e, s, gg);
            _(r, tQY);
            return r;
        };
        e_[x[0]] = {
            f: m0,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[1]] = {};
        var m1 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_26_2();
            var bSY = _n('r');
            _rz(z, bSY, 'style', 0, e, s, gg);
            var xUY = _n('v');
            _rz(z, xUY, 'class', 1, e, s, gg);
            var oVY = _mz(z, 'el', ['usePlace', -1, 'title', 2], [], e, s, gg);
            _(xUY, oVY);
            var fWY = _mz(z, 'v', ['bind:tap', 3, 'class', 1], [], e, s, gg);
            var cXY = _mz(z, 'a', ['src', 5, 'vClass', 1], [], e, s, gg);
            _(fWY, cXY);
            _(xUY, fWY);
            var hYY = _v();
            _(xUY, hYY);
            var oZY = function (o2Y, c1Y, l3Y, gg) {
                var t5Y = _v();
                _(l3Y, t5Y);
                if (_oz(z, 9, o2Y, c1Y, gg)) {
                    t5Y.wxVkey = 1;
                }
                t5Y.wxXCkey = 1;
                return l3Y;
            };
            hYY.wxXCkey = 2;
            _2z(z, 7, oZY, e, s, gg, hYY, 'item', 'index', '*this');
            var e6Y = _n('t');
            _(xUY, e6Y);
            _(bSY, xUY);
            var oTY = _v();
            _(bSY, oTY);
            if (_oz(z, 10, e, s, gg)) {
                oTY.wxVkey = 1;
                var b7Y = _mz(z, 'j_', ['bind:close', 11, 'bind:refreshGroup', 1, 'bind:tap', 2, 'isModify', 3, 'selectedGroup', 4], [], e, s, gg);
                _(oTY, b7Y);
            }
            oTY.wxXCkey = 1;
            oTY.wxXCkey = 3;
            _(r, bSY);
            return r;
        };
        e_[x[1]] = {
            f: m1,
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
                g = '$gwx15_XC_26';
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
    $gwx15_XC_26();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/editGroup/a/a.wxml'] = [$gwx15_XC_26, './packageOther/pages/editGroup/a/a.wxml'];
} else {
    __wxAppCode__['packageOther/pages/editGroup/a/a.wxml'] = $gwx15_XC_26('./packageOther/pages/editGroup/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/editGroup/index.wxml'] = [$gwx15_XC_26, './packageOther/pages/editGroup/index.wxml'];
} else {
    __wxAppCode__['packageOther/pages/editGroup/index.wxml'] = $gwx15_XC_26('./packageOther/pages/editGroup/index.wxml');
}
__wxRoute = 'packageOther/pages/editGroup/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/editGroup/a/a.js';
define(
    'packageOther/pages/editGroup/a/a.js',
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

        var e = require('../../../../@babel/runtime/w');
        var r = require('../../../../c');
        var o = require('../../../c');
        (0, r.p)({
            p: {
                selectedGroup: [
                    3,
                    {},
                    function (e) {
                        if (e && e.groupId) {
                            this.s({
                                groupNameVal: e.groupName
                            });
                        }
                    }
                ],
                isModify: [2, false]
            },
            d: {
                groupNameVal: ''
            },
            m: {
                close() {
                    this.t('close');
                },
                changeValue(e) {
                    var o = e.detail.value;
                    this.s({
                        groupNameVal: e.detail.value
                    });
                    if (o.length >= 8) {
                        (0, r.h)({
                            title: '组名最多可输入8个字',
                            icon: 'none'
                        });
                    }
                },
                submit: (0, r._)(function () {
                    var that = this;
                    var { selectedGroup: i = {}, groupNameVal: n = '', isModify: u } = that;
                    if (n !== i.groupName) {
                        var a = '更改成功';
                        var c = o.aw;
                        u || ((a = '添加成功'), (c = o.ax));
                        return (0, r.G)(
                            (0, r.o)(
                                function () {
                                    return (0, r.f)(
                                        (0, r.b)(
                                            e(
                                                e({}, c),
                                                {},
                                                {
                                                    data: {
                                                        group_name: n,
                                                        group_id: i.groupId
                                                    }
                                                }
                                            )
                                        ),
                                        function (e) {
                                            if ((e = e || {}).success) {
                                                (0, r.h)({
                                                    title: a,
                                                    icon: 'none'
                                                });
                                                (0, r.cP)(500);
                                                that.t('refreshGroup');
                                            } else {
                                                (0, r.h)({
                                                    title: e.errorMsg || '操作失败',
                                                    icon: 'none'
                                                });
                                            }
                                        }
                                    );
                                },
                                function (e) {
                                    (0, r.h)({
                                        title: e.errorMsg || '操作失败',
                                        icon: 'none'
                                    });
                                }
                            )
                        );
                    }
                    (0, r.h)({
                        title: '没有信息变更！',
                        icon: 'none'
                    });
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageOther/pages/editGroup/a/a.js'
    }
);
require('./packageOther/pages/editGroup/a/a.js');
__wxRoute = 'packageOther/pages/editGroup/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/editGroup/index.js';
define(
    'packageOther/pages/editGroup/index.js',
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
        require('../../../n/bh/a');
        var r = require('../../c');
        (0, i.p)({
            pageProperties: r.ay,
            data: {
                selectedGroup: {},
                isModify: false,
                quickReplyGroupVolist: [],
                editGroupShow: false
            },
            onLoad() {
                this.reqQuickReply();
            },
            reqQuickReply: (0, t._)(function () {
                var that = this;
                return (0, t.G)(
                    (0, t.o)(function () {
                        return (0, t.f)(
                            (0, t.b)(
                                e(
                                    e({}, r.a2),
                                    {},
                                    {
                                        data: {}
                                    }
                                )
                            ),
                            function (e) {
                                if ((e = (0, t.k)(e || {}, 'result.quickReplyGroupVolist')) && e.length > 1) {
                                    that.setData({
                                        quickReplyGroupVolist: e
                                    });
                                    that.setData({
                                        selectedGroup: e[1]
                                    });
                                }
                            }
                        );
                    }, t.q)
                );
            }),
            refreshGroup() {
                this.closeEditGroupAction();
                this.reqQuickReply();
            },
            deleteGroup: (0, t._)(function (i) {
                var that = this;
                var { item: u } = (0, t.g)(i);
                return (0, t.f)(
                    t.w.showModal({
                        title: '',
                        content: '确认删除这个分组吗？',
                        cancelText: '取消',
                        confirmText: '确认',
                        confirmColor: '#07C160'
                    }),
                    function (i) {
                        return (0, t.D)(function () {
                            if (i.confirm && u) {
                                return (0, t.G)(
                                    (0, t.o)(
                                        function () {
                                            return (0, t.f)(
                                                (0, t.b)(
                                                    e(
                                                        e({}, r.az),
                                                        {},
                                                        {
                                                            data: {
                                                                group_id: u.groupId
                                                            }
                                                        }
                                                    )
                                                ),
                                                function (e) {
                                                    if (e) {
                                                        that.reqQuickReply();
                                                        (0, t.h)({
                                                            title: '删除成功',
                                                            icon: 'none'
                                                        });
                                                    }
                                                }
                                            );
                                        },
                                        function (e) {
                                            (0, t.h)({
                                                title: e.errorMsg || '操作失败',
                                                icon: 'none'
                                            });
                                        }
                                    )
                                );
                            }
                        });
                    }
                );
            }),
            showEditGroupAction(e) {
                var { item: i } = (0, t.g)(e);
                if (i) {
                    this.setData({
                        selectedGroup: i,
                        isModify: true
                    });
                } else {
                    this.setData({
                        selectedGroup: {},
                        isModify: false
                    });
                }
                this.setData({
                    editGroupShow: true
                });
            },
            closeEditGroupAction(e) {
                this.setData({
                    editGroupShow: false
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/editGroup/index.js'
    }
);
require('./packageOther/pages/editGroup/index.js');
