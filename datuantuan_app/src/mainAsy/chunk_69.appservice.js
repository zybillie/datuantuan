$gwx3_XC_68 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_68 || [];
        function gz$gwx3_XC_68_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_68_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_68_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_68_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'show']]);
                Z([3, '9957372']);
                Z([3, 'close']);
                Z([3, 'inner']);
                Z([
                    [2, '!'],
                    [[7], [3, 'hasCompleted']]
                ]);
                Z([[7], [3, 'questionList']]);
                Z([3, 'bxs']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'qid']],
                    [1, 1106]
                ]);
                Z([[6], [[7], [3, 'showQuesInput']], [[6], [[7], [3, 'item']], [3, 'qid']]]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'qid']],
                    [1, 1104]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_68_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_68_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_68 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_68 = true;
        var x = ['./mainAsy/a/cs/b.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_68_1();
            var lMT = _v();
            _(r, lMT);
            if (_oz(z, 0, e, s, gg)) {
                lMT.wxVkey = 1;
                var aNT = _mz(z, 'e', ['useNew', -1, 'log', 1], [], e, s, gg);
                var tOT = _mz(z, 'c', ['bind:close', 2, 'closeType', 1], [], e, s, gg);
                var ePT = _v();
                _(tOT, ePT);
                if (_oz(z, 4, e, s, gg)) {
                    ePT.wxVkey = 1;
                    var bQT = _v();
                    _(ePT, bQT);
                    var oRT = function (oTT, xST, fUT, gg) {
                        var hWT = _n('v');
                        _rz(z, hWT, 'class', 6, oTT, xST, gg);
                        var oXT = _v();
                        _(hWT, oXT);
                        if (_oz(z, 7, oTT, xST, gg)) {
                            oXT.wxVkey = 1;
                            var oZT = _v();
                            _(oXT, oZT);
                            if (_oz(z, 8, oTT, xST, gg)) {
                                oZT.wxVkey = 1;
                            }
                            oZT.wxXCkey = 1;
                        }
                        var cYT = _v();
                        _(hWT, cYT);
                        if (_oz(z, 9, oTT, xST, gg)) {
                            cYT.wxVkey = 1;
                        }
                        oXT.wxXCkey = 1;
                        cYT.wxXCkey = 1;
                        _(fUT, hWT);
                        return fUT;
                    };
                    bQT.wxXCkey = 2;
                    _2z(z, 5, oRT, e, s, gg, bQT, 'item', 'index', '');
                }
                ePT.wxXCkey = 1;
                _(aNT, tOT);
                _(lMT, aNT);
            }
            lMT.wxXCkey = 1;
            lMT.wxXCkey = 3;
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
                g = '$gwx3_XC_68';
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
    $gwx3_XC_68();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/cs/b.wxml'] = [$gwx3_XC_68, './mainAsy/a/cs/b.wxml'];
} else {
    __wxAppCode__['mainAsy/a/cs/b.wxml'] = $gwx3_XC_68('./mainAsy/a/cs/b.wxml');
}
__wxRoute = 'mainAsy/a/cs/b';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/cs/b.js';
define(
    'mainAsy/a/cs/b.js',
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

        var t = require('../../../@babel/runtime/a');
        var e = require('../../../c');
        var s = {
            fz(s) {
                var { val: i, qid: r, type: a, maxSelectCnt: n } = (0, e.g)(s);
                var u = this.selectMap[r] || [];
                var o = u.includes(i);
                if (n > 1) {
                    if (u.length >= n && !o) {
                        return void this.$showToast({
                            title: '最多只能选择' + n + '项'
                        });
                    }
                    u = o ? u.filter((t) => t !== i) : u.concat(i);
                } else {
                    u = [i];
                }
                var h = this.customInputOptions[r] || [];
                if (1 === a) {
                    h = h.includes(i) ? h : h.concat(i);
                }
                this.setData(
                    t(
                        t({}, 'selectMap.' + r, u),
                        'showQuesInput.' + r,
                        u.some((t) => h.includes(t))
                    )
                );
                this.fA();
                this.customInputOptions[r] = h;
            },
            fA() {
                var { questionList: t, selectMap: e, curStep: s = 0 } = this;
                var i = (1 / t.length) * 100;
                var r = '';
                var a = (s ? [t[s - 1]] : t).every((t) => {
                    var { qid: s } = t;
                    return !!(e[s] || []).length || ((r = '请选择你的答案'), false);
                });
                this.setData({
                    allQuesIsAnswer: a,
                    errorMsg: r,
                    progress: a ? s * i : Math.max(s - 1, 0) * i,
                    answerNum: a ? s : Math.max(s - 1, 0)
                });
            },
            fB(s) {
                var { qid: i, value: r } = (0, e.g)(s);
                if (r && r.length >= 20) {
                    this.$showToast({
                        title: '最多可输入20字'
                    });
                }
                this.setData(t({}, 'extraInput.' + i, r));
                this.fA();
            },
            submit: (0, e._)(function (t, s) {
                if (void 0 === s) {
                    s = false;
                }
                var that = this;
                var { hasCompleted: r } = that;
                return (0, e.o)(
                    function () {
                        that.$showLoading();
                        return (0, e.f)(
                            that.$baseRequest({
                                url: '/api/ktt_gateway/user/new_user/guide/info_update',
                                $s: true,
                                $c: true,
                                data: t
                            }),
                            function (t) {
                                that.$hideLoading();
                                return (function () {
                                    if (t.result) {
                                        return (0, e.d)(
                                            function () {
                                                if (!s) {
                                                    return (0, e.a8)(
                                                        (0, e.aj)({
                                                            title: r ? '感谢你的反馈，我们会继续努力！' : '提交成功'
                                                        })
                                                    );
                                                }
                                            },
                                            function () {
                                                that.setData({
                                                    errorMsg: '',
                                                    extraInput: {},
                                                    selectMap: {},
                                                    curStep: 0,
                                                    allQuesIsAnswer: false,
                                                    bExtraQuestions: []
                                                });
                                                that.$emit('onRefres');
                                                that.$emit('refreshIcon');
                                                that.$emit('queryActivityBanner');
                                                that.$emit('close');
                                                return true;
                                            }
                                        );
                                    }
                                })();
                            }
                        );
                    },
                    function (t) {
                        that.$showToast({
                            title: t.errorMsg
                        });
                        that.$hideLoading();
                    }
                );
            }),
            genSubmitParams(t) {
                var { extraInput: e, selectMap: s, questionScene: i, wxId: r } = this;
                var a = {
                    answers: {
                        scene: i,
                        questions: t.reduce((t, i) => {
                            var { qid: r, maxSelectCnt: a, options: n } = i;
                            var u = s[r];
                            var o = n
                                .filter((t) => u.includes(t.optId))
                                .map((t) => {
                                    var { type: s } = t;
                                    if (1 === s) {
                                        t.value = e[r] || '';
                                    }
                                    return t;
                                });
                            t.push({
                                qid: r,
                                maxSelectCnt: a,
                                options: o
                            });
                            return t;
                        }, [])
                    }
                };
                if (r) {
                    a.wxId = r;
                }
                return a;
            }
        };
        (0, e.p)({
            p: {
                questionList: [4, []],
                show: [2, false]
            },
            d: {
                QUESTION_MAP: {
                    1101: '1、请选择您的业务类型',
                    1104: '2、使用快团团的需求',
                    1105: '1. 你是通过什么渠道了解到快团团的？',
                    1106: '你想在快团团买到什么商品？'
                },
                questionScene: 7,
                hasCompleted: false
            },
            b: [
                (0, e.b$)({
                    d: {
                        extraInput: {},
                        showQuesInput: {},
                        selectMap: {},
                        allQuesIsAnswer: false,
                        errorMsg: '请选择你的答案',
                        progress: 0,
                        answerNum: 0
                    },
                    m: s
                })
            ],
            customInputOptions: {},
            lifetimes: {
                created() {
                    this.customInputOptions = {};
                }
            },
            m: {
                vK() {
                    this.$baseRequest({
                        url: '/api/ktt_gateway/user/new_user/questionnaire/query/v2',
                        $c: true,
                        $s: true,
                        data: {
                            scene: 7
                        }
                    }).then((t) => {
                        var { result: e = {} } = t || {};
                        var { isFinished: s, questionnaire: i = {} } = e;
                        var { questions: r = [] } = i;
                        this.s({
                            hasCompleted: s,
                            questionList: r
                        });
                    });
                },
                handleSubmit() {
                    this.$click({
                        page_el_sn: 9957372
                    });
                    this.fA();
                    this.errorMsg
                        ? this.$showToast({
                              title: this.errorMsg
                          })
                        : this.submit(this.genSubmitParams(this.questionList));
                },
                close() {
                    this.t('close');
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/cs/b.js'
    }
);
require('./mainAsy/a/cs/b.js');
