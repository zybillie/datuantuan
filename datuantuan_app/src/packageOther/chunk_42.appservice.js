$gwx15_XC_37 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_37 || [];
        function gz$gwx15_XC_37_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_37_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_37_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_37_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '编辑快捷回复']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_37_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_37_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_37 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_37 = true;
        var x = ['./packageOther/pages/replyDetailPage/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_37_1();
            var eZ5 = _n('r');
            _rz(z, eZ5, 'style', 0, e, s, gg);
            var b15 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(eZ5, b15);
            _(r, eZ5);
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
                g = '$gwx15_XC_37';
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
    $gwx15_XC_37();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/replyDetailPage/index.wxml'] = [$gwx15_XC_37, './packageOther/pages/replyDetailPage/index.wxml'];
} else {
    __wxAppCode__['packageOther/pages/replyDetailPage/index.wxml'] = $gwx15_XC_37('./packageOther/pages/replyDetailPage/index.wxml');
}
__wxRoute = 'packageOther/pages/replyDetailPage/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/replyDetailPage/index.js';
define(
    'packageOther/pages/replyDetailPage/index.js',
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
        var r = require('../../../c');
        var t = require('../../$/a5');
        var n = require('../../c');
        (0, t.p)({
            pageProperties: n.bq,
            mixins: [r.gf],
            data: {
                maxDescribeCount: 200,
                describe: '',
                currentGroup: {},
                currentMsg: {},
                editGroupShow: false
            },
            onLoad() {
                var { currentMsg: e = '', currentGroup: r = '' } = this.$query;
                try {
                    e = JSON.parse(e) || {};
                    r = JSON.parse(r) || {};
                    this.setData({
                        currentMsg: e,
                        currentGroup: r,
                        describe: e.messageContent
                    });
                } catch (e) {
                    console.log('CatchClause', e);
                    console.log('CatchClause', e);
                }
            },
            deleteEdit: (0, r._)(function () {
                var { currentGroup: t = {}, currentMsg: i = {} } = this;
                if (i.messageId) {
                    return (0, r.G)(
                        (0, r.o)(
                            function () {
                                return (0, r.f)(
                                    (0, r.b)(
                                        e(
                                            e({}, n.br),
                                            {},
                                            {
                                                data: {
                                                    message_id: i.messageId,
                                                    group_id: t.groupId
                                                }
                                            }
                                        )
                                    ),
                                    function (e) {
                                        if ((e = e || {}).success) {
                                            (0, r.h)({
                                                title: '删除成功',
                                                icon: 'none'
                                            });
                                            (0, r.cP)(2000);
                                            (0, r.dy)();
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
            }),
            addNewMsg: (0, r._)(function () {
                var { currentGroup: t = {}, describe: i = '', currentMsg: s = {} } = this;
                if (i !== s.messageContent) {
                    if (i) {
                        var u = '添加成功';
                        var o = n.bs;
                        if (s.messageId) {
                            u = '更改成功';
                            o = n.bt;
                        }
                        return (0, r.G)(
                            (0, r.o)(
                                function () {
                                    return (0, r.f)(
                                        (0, r.b)(
                                            e(
                                                e({}, o),
                                                {},
                                                {
                                                    data: {
                                                        message_id: s.messageId,
                                                        message_content: i,
                                                        group_id: t.groupId
                                                    }
                                                }
                                            )
                                        ),
                                        function (e) {
                                            e = e || {};
                                            return (0, r.D)(function () {
                                                if (e.success) {
                                                    (0, r.h)({
                                                        title: u,
                                                        icon: 'none'
                                                    });
                                                    return (0, r.f)((0, r.cP)(2000), function () {
                                                        (0, r.dy)();
                                                    });
                                                }
                                                (0, r.h)({
                                                    title: e.errorMsg || '操作失败',
                                                    icon: 'none'
                                                });
                                            });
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
                } else {
                    (0, r.h)({
                        title: '没有信息变更！',
                        icon: 'none'
                    });
                }
            }),
            handleTextareaInput(e) {
                var t = (0, r.g)(e, 'value') || '';
                this.setData({
                    describe: t
                });
            },
            submitEdit() {}
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/replyDetailPage/index.js'
    }
);
require('./packageOther/pages/replyDetailPage/index.js');
