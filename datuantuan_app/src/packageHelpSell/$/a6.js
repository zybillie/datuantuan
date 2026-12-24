Object.defineProperty(exports, '__esModule', {
    value: true
});
exports.m = l;
exports.p = function (e) {
    e = l(e, [(0, i.kP)(e), ...(e.mixins || [])]);
    var { store: a, onLoadNoLogin: s, onLoadBefore: r, onLoad: h, onShow: g, onSignIn: c, onHide: d, onUnload: p, onSignInFail: $, onSignInComplete: u } = e;
    var S = n(e, t);
    var __wtu_export = o(
        o(
            {
                pageProperties: {
                    page_sn: 0,
                    page_name: ''
                },
                $getBizLog: () => ({}),
                $getGrayCenter() {}
            },
            S
        ),
        {},
        {
            $unLoad: false,
            $visible: true,
            $hasShow: false,
            $performance: {
                onLoadTime: 0
            },
            $isHotLaunch: false,
            $isColdLaunch: false,
            $hasOnloadFinished: false,
            $referPage: null,
            $query: {},
            $nextPageQuery: {},
            $nextShowCallback: {
                all: []
            },
            $nextHideCallback: {
                all: []
            },
            onLoadBefore() {
                (0, i.kQ)(this);
                return i.kR.call(this, e).catch(i.e);
            },
            onLoad(e) {
                this.$currentPage = this;
                this.$pageId = (0, i.kS)(this);
                this.$eventChannel = new i.kT(this);
                if (a) {
                    this.$subscribeStore();
                }
                i.kU.call(this, {
                    onLoadNoLogin: s,
                    onLoadBefore: r,
                    onLoad: h,
                    query: e
                });
            },
            onShow() {
                if (this.$hasShow) {
                    this.$subscribeStore();
                }
                i.kV.call(this, {
                    onShow: g
                });
            },
            onHide() {
                i.kW.call(this, {
                    onHide: d
                });
            },
            onUnload() {
                i.kX.call(this, {
                    onUnload: p
                });
            },
            onSignIn() {
                for (var e = arguments.length, n = new Array(e), o = 0; o < e; o++) {
                    n[o] = arguments[o];
                }
                this.$prePageProxyUserNo = this.$getCurrentProxyUserNo();
                var i = () => {
                    if (c) {
                        c.apply(this, n);
                    }
                    this.$nextShowCallback.signIn = [];
                    this.$hasSignInTrigger = true;
                };
                if (this.$visible || this.$signImmediately) {
                    i();
                } else {
                    this.$nextShowCallback.signIn = [i];
                }
            },
            onSignInFail() {
                if ((this.$visible || this.$signImmediately) && $) {
                    $.apply(this);
                }
            },
            onSignInComplete() {
                var e = () => {
                    if (u) {
                        u.apply(this);
                    }
                    this.$nextShowCallback.signInComplete = [];
                };
                if (this.$visible || this.$signImmediately) {
                    e();
                } else {
                    this.$nextShowCallback.signInComplete = [e];
                }
                this.$hasSignInCompleteTrigger = true;
            }
        }
    );
};
var e = require('../../@babel/runtime/a');
var n = require('../../@babel/runtime/y');
var o = require('../../@babel/runtime/w');
var i = require('../../c');
var a = ['data', 'staticData', 'mixins'];
var t = ['store', 'onLoadNoLogin', 'onLoadBefore', 'onLoad', 'onShow', 'onSignIn', 'onHide', 'onUnload', 'onSignInFail', 'onSignInComplete'];
var s = (0, i.kO)();
var r = [
    'onLoad',
    'onLoadNoLogin',
    'onShow',
    'onReady',
    'onHide',
    'onUnload',
    'onPullDownRefresh',
    'onReachBottom',
    'onPageScroll',
    'onResize',
    'onTabItemTap',
    'onSaveExitState',
    'onLoadBefore',
    'onSignIn',
    'onSignInFail',
    'onSignInComplete'
];
function l(i, t, h) {
    if (void 0 === t) {
        t = [];
    }
    if (void 0 === h) {
        h = new Map();
    }
    var g = Object.keys(i);
    t.forEach((t) => {
        if (!h.has(t)) {
            h.set(t, true);
            var c = o({}, t || {});
            var { data: d, staticData: p, mixins: $ } = c;
            var u = n(c, a);
            if ($) {
                l(i, $, h);
            }
            if (d) {
                i.data = (function (e, n, o) {
                    if (void 0 === e) {
                        e = {};
                    }
                    if (void 0 === n) {
                        n = {};
                    }
                    var i = Object.assign({}, e, n);
                    ['$gray'].forEach((o) => {
                        if (Object.prototype.hasOwnProperty.call(i, o)) {
                            i[o] = Object.assign({}, e[o], n[o]);
                        }
                    });
                    return i;
                })(d, i.data);
            }
            if (p) {
                i.staticData = Object.assign({}, p, i.staticData);
            }
            Object.keys(u).forEach((n) => {
                if (0 === n.indexOf('_mixin') || r.includes(n))
                    Object.assign(
                        i,
                        e(
                            {},
                            n,
                            ((o = i[n]),
                            (a = u[n]),
                            function () {
                                for (var e = arguments.length, n = new Array(e), i = 0; i < e; i++) {
                                    n[i] = arguments[i];
                                }
                                var t;
                                try {
                                    t = o && o.apply(this, n);
                                } catch (n) {
                                    console.log('CatchClause', n);
                                    console.log('CatchClause', n);
                                    Promise.reject(n);
                                }
                                return t instanceof Promise ? t.then(() => a && a.apply(this, n)) : a && a.apply(this, n);
                            })
                        )
                    );
                else if (0 !== n.indexOf('_overWrite') && i[n]) {
                    if (!s) {
                        throw new Error('重复的key: ' + n);
                    }
                } else {
                    g.includes(n) || Object.assign(i, e({}, n, c[n]));
                }
                var o;
                var a;
            });
        }
    });
    return i;
}
