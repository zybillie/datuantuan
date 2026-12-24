$gwx15_XC_8 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_8 || [];
        function gz$gwx15_XC_8_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'faqId']],
                    [1, '修改常见问题'],
                    [1, '添加常见问题']
                ]);
                Z([1, 16]);
                Z([3, 'width: 100%']);
                Z([1, 0]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_8_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_8 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_8 = true;
        var x = ['./packageOther/pages/chatAutoReplyCommonProblemEdit/chatAutoReplyCommonProblemEdit.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_8_1();
            var bWN = _n('r');
            _rz(z, bWN, 'style', 0, e, s, gg);
            var oXN = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(bWN, oXN);
            var xYN = _mz(z, 't', ['default', 2, 'style', 1], [], e, s, gg);
            _(bWN, xYN);
            var oZN = _n('t');
            _rz(z, oZN, 'default', 4, e, s, gg);
            _(bWN, oZN);
            _(r, bWN);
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
                g = '$gwx15_XC_8';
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
    $gwx15_XC_8();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/chatAutoReplyCommonProblemEdit/chatAutoReplyCommonProblemEdit.wxml'] = [
        $gwx15_XC_8,
        './packageOther/pages/chatAutoReplyCommonProblemEdit/chatAutoReplyCommonProblemEdit.wxml'
    ];
} else {
    __wxAppCode__['packageOther/pages/chatAutoReplyCommonProblemEdit/chatAutoReplyCommonProblemEdit.wxml'] = $gwx15_XC_8(
        './packageOther/pages/chatAutoReplyCommonProblemEdit/chatAutoReplyCommonProblemEdit.wxml'
    );
}
__wxRoute = 'packageOther/pages/chatAutoReplyCommonProblemEdit/chatAutoReplyCommonProblemEdit';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/chatAutoReplyCommonProblemEdit/chatAutoReplyCommonProblemEdit.js';
define(
    'packageOther/pages/chatAutoReplyCommonProblemEdit/chatAutoReplyCommonProblemEdit.js',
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
        var a = require('../../c');
        var s = require('../../$/az');
        var i = require('../../$/aq');
        require('../../../n/bh/a');
        var { setNeedFetch: n, setCurrentReplyInfo: r } = a.y;
        var o = (0, t.bI)({
            mapState: (e) => ({
                currentReplyInfo: e.chatAutoReply.currentReplyInfo
            }),
            mapDispatch: {
                setCurrentReplyInfo: r,
                setNeedFetch: n
            }
        });
        (0, t.f_)({
            pageProperties: a.z,
            behaviors: [
                (0, i.i)(
                    {},
                    {
                        chatAutoReplySet: a.v
                    }
                ),
                o
            ],
            data: {
                editType: {
                    0: '添加常见问题',
                    1: '修改常见问题'
                },
                question: '',
                answer: '',
                faqId: '',
                currentReplyInfo: {},
                showDelete: false
            },
            methods: {
                onSignIn() {
                    this.initQuery();
                    this.PI();
                },
                initQuery() {
                    var { auto_reply_problem_faq_id: e, show_delete: t } = this.$query;
                    this.s({
                        faqId: e,
                        showDelete: !!t
                    });
                },
                PI: (0, t._)(function () {
                    var that = this;
                    if (that.faqId) {
                        return (0, t.f)(
                            that.$baseRequest(
                                e(
                                    e({}, a.s),
                                    {},
                                    {
                                        data: {
                                            faq_ids: [that.faqId]
                                        }
                                    }
                                )
                            ),
                            function (e) {
                                var { result: t, success: a = false } = e;
                                if (a) {
                                    var { faqList: i = [] } = t;
                                    var { question: n = '', answer: r = '' } = i[0];
                                    that.s({
                                        question: n,
                                        answer: r
                                    });
                                } else {
                                    that.$showToast({
                                        title: '获取失败，请稍后重试',
                                        icon: 'none'
                                    });
                                }
                            }
                        );
                    }
                }),
                PJ(e) {
                    var { value: a } = (0, t.g)(e);
                    if (a.length > 200) {
                        a = a.substring(0, 200);
                        this.$showToast({
                            title: '自动回复不可超过200字哦',
                            icon: 'none'
                        });
                    }
                    this.s({
                        answer: a
                    });
                },
                PK(e) {
                    for (var { value: a } = (0, t.g)(e); a.length > 10; ) {
                        var i = (0, s.g)(a, 10);
                        a = (0, s.g)(a, i.length - 1).join('');
                        this.$showToast({
                            title: '问题字数不超过10字哦',
                            icon: 'none'
                        });
                    }
                    this.s({
                        question: a
                    });
                },
                validator() {
                    var { question: e, answer: t } = this;
                    if (e) {
                        if (t) {
                            return true;
                        }
                        this.$showToast({
                            title: '请输入自动回复哦',
                            icon: 'none'
                        });
                    } else {
                        this.$showToast({
                            title: '请输入问题哦',
                            icon: 'none'
                        });
                    }
                },
                handleSubmit: (0, t._)(function () {
                    var that = this;
                    if (that.validator()) {
                        var {
                            question: i,
                            answer: n,
                            faqId: r,
                            currentReplyInfo: { faqList: o = [] }
                        } = that;
                        var u = r ? a.B : a.D;
                        return (0, t.f)(
                            that.$baseRequest(
                                e(
                                    e({}, u),
                                    {},
                                    {
                                        data: {
                                            question: i,
                                            answer: n,
                                            faq_id: r || void 0
                                        }
                                    }
                                )
                            ),
                            function (a) {
                                var { success: u = false } = a || {};
                                if (u) {
                                    (0, t.K)({
                                        type: 'chat_auto_reply',
                                        tags: {
                                            chatAutoReply: 'problemEdit'
                                        }
                                    });
                                    if (o.findIndex((e) => e.faqId === r) > -1) {
                                        that.setNeedFetch(true);
                                        var d = (0, t.dB)(o);
                                        var f = d.find((e) => e.faqId === r);
                                        f.question = i;
                                        f.answer = n;
                                        that.setCurrentReplyInfo(
                                            e(
                                                e({}, that.currentReplyInfo),
                                                {},
                                                {
                                                    faqList: d
                                                }
                                            )
                                        );
                                    }
                                    (0, t.dy)();
                                }
                            }
                        );
                    }
                }),
                delete() {
                    var { currentReplyInfo: a = {}, faqId: s } = this;
                    var { faqList: i } = a;
                    var n = i.findIndex((e) => s === e.faqId);
                    if (n > -1) {
                        var r = (0, t.dB)(i);
                        r.splice(n, 1);
                        this.setNeedFetch(true);
                        this.setCurrentReplyInfo(
                            e(
                                e({}, this.currentReplyInfo),
                                {},
                                {
                                    faqList: r
                                }
                            )
                        );
                    }
                },
                handleCancel() {
                    if (this.showDelete) {
                        this.delete();
                    }
                    (0, t.dy)();
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/chatAutoReplyCommonProblemEdit/chatAutoReplyCommonProblemEdit.js'
    }
);
require('./packageOther/pages/chatAutoReplyCommonProblemEdit/chatAutoReplyCommonProblemEdit.js');
