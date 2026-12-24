$gwx15_XC_7 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_7 || [];
        function gz$gwx15_XC_7_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '常见问题']);
                Z([3, 'fi-']);
                Z([[7], [3, 'faqList']]);
                Z([3, 'select']);
                Z([3, 'left']);
                Z([[6], [[7], [3, 'item']], [3, 'faqId']]);
                Z([[7], [3, 'index']]);
                Z([[6], [[7], [3, 'selectedListMap']], [[6], [[7], [3, 'item']], [3, 'faqId']]]);
                Z([1, 32]);
                Z([1, 0]);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_7_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_7 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_7 = true;
        var x = ['./packageOther/pages/chatAutoReplyCommonProblem/chatAutoReplyCommonProblem.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_7_1();
            var eHN = _n('r');
            _rz(z, eHN, 'style', 0, e, s, gg);
            var bIN = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(eHN, bIN);
            var oJN = _n('v');
            _rz(z, oJN, 'class', 2, e, s, gg);
            var xKN = _v();
            _(oJN, xKN);
            var oLN = function (cNN, fMN, hON, gg) {
                var cQN = _mz(z, 'v', ['bind:tap', 4, 'class', 1, 'data-faqid', 2, 'data-idx', 3], [], cNN, fMN, gg);
                var oRN = _n('m');
                _rz(z, oRN, 'select', 8, cNN, fMN, gg);
                _(cQN, oRN);
                _(hON, cQN);
                return hON;
            };
            xKN.wxXCkey = 4;
            _2z(z, 3, oLN, e, s, gg, xKN, 'item', 'index', '');
            var lSN = _n('t');
            _rz(z, lSN, 'default', 9, e, s, gg);
            _(oJN, lSN);
            var aTN = _n('t');
            _rz(z, aTN, 'default', 10, e, s, gg);
            _(oJN, aTN);
            _(eHN, oJN);
            var tUN = _n('an');
            _rz(z, tUN, 'id', 11, e, s, gg);
            _(eHN, tUN);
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
                g = '$gwx15_XC_7';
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
    $gwx15_XC_7();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/chatAutoReplyCommonProblem/chatAutoReplyCommonProblem.wxml'] = [
        $gwx15_XC_7,
        './packageOther/pages/chatAutoReplyCommonProblem/chatAutoReplyCommonProblem.wxml'
    ];
} else {
    __wxAppCode__['packageOther/pages/chatAutoReplyCommonProblem/chatAutoReplyCommonProblem.wxml'] = $gwx15_XC_7(
        './packageOther/pages/chatAutoReplyCommonProblem/chatAutoReplyCommonProblem.wxml'
    );
}
__wxRoute = 'packageOther/pages/chatAutoReplyCommonProblem/chatAutoReplyCommonProblem';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/chatAutoReplyCommonProblem/chatAutoReplyCommonProblem.js';
define(
    'packageOther/pages/chatAutoReplyCommonProblem/chatAutoReplyCommonProblem.js',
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
        var s = require('../../$/aq');
        require('../../../n/bh/a');
        var { setNeedFetch: r, setCurrentReplyInfo: n } = a.y;
        var i = (0, t.bI)({
            mapState: (e) => ({
                currentReplyInfo: e.chatAutoReply.currentReplyInfo
            }),
            mapDispatch: {
                setCurrentReplyInfo: n,
                setNeedFetch: r
            }
        });
        (0, t.f_)({
            pageProperties: a.r,
            behaviors: [
                (0, s.i)(
                    {},
                    {
                        chatAutoReplySet: a.v
                    }
                ),
                i
            ],
            data: {
                faqList: [],
                selectedListMap: {},
                selectedList: [],
                currentReplyInfo: {
                    faqList: [],
                    replyId: ''
                }
            },
            methods: {
                onSignIn: (0, t._)(function () {
                    var that = this;
                    return (0, t.f)(that.PF(), function () {
                        that.initSelectedList();
                    });
                }),
                PF: (0, t._)(function () {
                    var that = this;
                    return (0, t.f)(that.$baseRequest(e({}, a.s)), function (e) {
                        var { result: { faqList: t = [] } = {}, success: a } = e || {};
                        if (a) {
                            that.s({
                                faqList: t
                            });
                        }
                    });
                }),
                initSelectedList() {
                    var {
                        currentReplyInfo: { faqList: e }
                    } = this;
                    var t = {};
                    e.forEach((e) => {
                        t[e.faqId] = e;
                    });
                    this.s({
                        selectedListMap: t,
                        selectedList: Object.keys(t)
                    });
                },
                PG(e) {
                    if (20 === this.faqList.length) {
                        return this.$showToast({
                            title: '最多添加20个常见问题哦',
                            icon: 'none'
                        });
                    }
                    var { faqid: a } = (0, t.g)(e);
                    this.$addNextShowCallback(() => {
                        this.PF();
                    });
                    (0, t.O)({
                        url: t.L.chatAutoReplyCommonProblemEdit,
                        params: {
                            auto_reply_problem_faq_id: a
                        }
                    });
                },
                select(e) {
                    var { faqid: a, idx: s } = (0, t.g)(e);
                    var { selectedListMap: r, faqList: n } = this;
                    if (r[a]) {
                        delete r[a];
                    } else {
                        r[a] = n[s];
                    }
                    var i = Object.keys(r);
                    if (i.length > 5) {
                        this.$showToast({
                            title: '最多选择5个常见问题哦～',
                            icon: 'none'
                        });
                        return void delete r[a];
                    }
                    this.s({
                        selectedListMap: r,
                        selectedList: i
                    });
                },
                handleSubmit: (0, t._)(function () {
                    var that = this;
                    var { currentReplyInfo: { replyId: r, textContent: n, replyStatus: i } = {}, selectedListMap: c } = that;
                    return (0, t.D)(function () {
                        if (r) {
                            return (0, t.f)(
                                that.$baseRequest(
                                    e(
                                        e({}, a.w),
                                        {},
                                        {
                                            data: {
                                                reply_id: r,
                                                reply_status: i,
                                                text_content: n,
                                                faq_ids: that.selectedList
                                            }
                                        }
                                    )
                                ),
                                function (e) {
                                    var { success: a = false } = e || {};
                                    if (a) {
                                        (0, t.K)({
                                            type: 'chat_auto_reply',
                                            tags: {
                                                chatAutoReply: 'problemListSave'
                                            }
                                        }),
                                            that.setNeedFetch(true),
                                            (0, t.dy)();
                                    } else {
                                        that.$showToast({
                                            title: '保存失败，请稍后重试',
                                            icon: 'none'
                                        });
                                    }
                                }
                            );
                        }
                        that.setCurrentReplyInfo(
                            e(
                                e({}, that.currentReplyInfo),
                                {},
                                {
                                    faqList: Object.values(c)
                                }
                            )
                        );
                        that.setNeedFetch(false);
                        (0, t.dy)();
                    });
                }),
                PH: (0, t._)(function (s) {
                    var that = this;
                    var { faqid: n } = (0, t.g)(s);
                    return (0, t.f)(
                        that.$showModal({
                            content: '确定删除么',
                            showCancel: true,
                            cancelText: '取消',
                            confirmText: '确定'
                        }),
                        function (s) {
                            return (0, t.D)(function () {
                                if (s.confirm) {
                                    return (0, t.f)(
                                        that.$baseRequest(
                                            e(
                                                e({}, a.x),
                                                {},
                                                {
                                                    data: {
                                                        faq_id: n
                                                    }
                                                }
                                            )
                                        ),
                                        function (a) {
                                            var { success: s = false } = a || {};
                                            return (0, t.D)(function () {
                                                if (s) {
                                                    var {
                                                        currentReplyInfo: { replyId: a }
                                                    } = that;
                                                    if (a) {
                                                        that.setNeedFetch(true);
                                                    }
                                                    var {
                                                        currentReplyInfo: { faqList: i = [] }
                                                    } = that;
                                                    var c = i.findIndex((e) => e.faqId === n);
                                                    if (c > -1) {
                                                        var o = (0, t.dB)(i);
                                                        o.splice(c, 1);
                                                        that.setCurrentReplyInfo(
                                                            e(
                                                                e({}, that.currentReplyInfo),
                                                                {},
                                                                {
                                                                    faqList: o
                                                                }
                                                            )
                                                        );
                                                    }
                                                    return (0, t.f)(that.PF(), function () {
                                                        that.initSelectedList();
                                                    });
                                                }
                                            });
                                        }
                                    );
                                }
                            });
                        }
                    );
                })
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/chatAutoReplyCommonProblem/chatAutoReplyCommonProblem.js'
    }
);
require('./packageOther/pages/chatAutoReplyCommonProblem/chatAutoReplyCommonProblem.js');
