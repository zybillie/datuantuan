<script>
require('@babel/runtime/b');
require('@babel/runtime/v');
require('@babel/runtime/x');
('use strict');
var e = require('@babel/runtime/o').default;
var a = require('@babel/runtime/w');
var r = require('./c.js');
require('./n/bh/a');
var t = e(require('./b/a'));
var n = ['ktt_index', 'ktt_activity', 'ktt_orderCheckout'];
class o extends r.au {
    constructor() {
        super(63522);
    }
    track(e) {
        return (0, r.av)(e);
    }
    addPerformanceEntry(e) {
        if (e.name !== r.aw.LAUNCH) {
            var a = ((0, r.ax)() || {}).pageProperties;
            if (!a) {
                return;
            }
            var { page_name: t } = a;
            if (!n.includes(t)) {
                return;
            }
            if (!Object.values(r.aw).includes(e.name)) {
                return;
            }
        }
        super.addPerformanceEntry(e);
    }
}
var i;
var s =
    ((i = null),
    function () {
        i || (i = new o());
        return i;
    });
function c(e) {
    var { level: a = 11 } = e || {};
    if (a > 10) {
        var { effectNow: t, hasOverTotal: n } = (0, r.aA)('onMemoryWarning' + a, 5, 60000, 600000);
        if (n) {
            return;
        }
        if (t) {
            if ((0, r.ay)(10)) {
                (0, r.az)({
                    name: 'onMemoryWarning_' + a,
                    errorCode: 17726228,
                    module: r.aD.ROUTE
                });
            } else {
                (0, r.aB)({
                    name: 'onMemoryWarning_' + a,
                    msg: 'onMemoryWarning_not_sampled_report',
                    data: {
                        level: a
                    }
                });
            }
        }
    }
}
if ('test' === r.aC.env) {
    global.pageSet = new WeakSet();
    setInterval(() => {
        var e = getCurrentPages().map((e) =>
            JSON.stringify({
                id: e.__wxExparserNodeId__,
                route: e.route
            })
        );
        console.log('=============== Tracking Page =================');
        console.log('pageList', e);
        console.log('pageSet', global.pageSet);
        console.log('================================');
    }, 4000);
}
var d = (0, r._)(function () {
    return (0, r.f)((0, r.aH)().catch(r.e), function (e) {
        if ((0, r.aE)((e = e || {}))) {
            e = (0, r.aF)(() => uni.getStorageSync('30'), {});
            (0, r.aG)(e);
        }
        return e;
    });
});
var u = (0, r._)(function () {
    return (0, r.o)(
        function () {
            if (uni.getStorageSync('18')) {
                return (0, r.f)((0, r.aL)(r.aM.collectionActivityDraft), function (e) {
                    if (e) {
                        uni.removeStorageSync('18');
                    }
                });
            }
        },
        function (e) {
            var a = e;
            (0, r.aB)({
                msg: 'clearLegacyDraftStorage fail',
                data: {
                    errMsg: (null == a ? void 0 : a.errMsg) || (null == a ? void 0 : a.message) || String(e)
                }
            });
        }
    );
});
var l = ['15', 'regionsStorage'];
function p() {
    l.forEach((e) => {
        try {
            uni.removeStorageSync(e);
        } catch (t) {
            console.log('CatchClause', t);
            console.log('CatchClause', t);
            var a = t;
            (0, r.aB)({
                msg: 'clearLegacyRegionsStorage fail',
                data: {
                    key: e,
                    errMsg: (null == a ? void 0 : a.errMsg) || (null == a ? void 0 : a.message) || String(t),
                    stack: null == a ? void 0 : a.stack
                }
            });
        }
    });
}
function g(e) {
    var a = uni.requestIdleCallback;
    if ('function' == typeof a) {
        try {
            return void a.call(wx, e, {
                timeout: 3000
            });
        } catch (e) {
            console.log('CatchClause', e);
            console.log('CatchClause', e);
        }
    }
    setTimeout(e, 0);
}
var v = uni.env.USER_DATA_PATH + '/demoData';
function h() {
    try {
        uni.getFileSystemManager().rmdir({
            dirPath: v,
            recursive: true,
            fail: r.e
        });
    } catch (e) {
        console.log('CatchClause', e);
        console.log('CatchClause', e);
    }
}
(0, r.bx)(r.bz);
var f = null;
var m = (() => {
    var e;
    return function () {
        var { brand: a, model: t, language: n, system: o } = (0, r.b4)();
        if (e) {
            e();
        }
        e = (0, r.bt)((e) => {
            var { networkType: i } = e;
            (0, r.b)({
                url: '/api/ktt_rec/rec_feeds/set_user_env_info',
                $e: true,
                data: {
                    user_env_info: {
                        manufacture: a,
                        model: t,
                        language: n,
                        system: o,
                        network: i
                    }
                },
                noRequestLog: true
            }).catch(r.e);
        });
        (0, r.bu)();
    };
})();
r.aP.init();
(0, r.aQ)({
    store: r.aR,
    getServerTimeSync: r.am,
    $CMT_AMPLIFY_RATE: 10,
    $appData: {},
    $ENV: 'test' === r.aC.env ? 'hutaojie' : 'production',
    env: uni.getAccountInfoSync().miniProgram.envVersion || 'release',
    $apiCategory: 'default',
    $onLaunchOptions: {},
    $isBanAutoRedirect: false,
    $isLoginRisk54002: false,
    onLaunch(e) {
        var a;
        r.aS.call(this);
        r.bv.initAttachLog();
        if ('packageDemo/pages/activity/activity' === (null == e ? void 0 : e.path) && (null === (a = null == e ? void 0 : e.query) || void 0 === a ? void 0 : a.id)) {
            (0, r.aT)(e.query.id);
        }
        var { scene: n, referrerInfo: o, apiCategory: i } = e || {};
        this.$onLaunchOptions = e;
        this.$referrerInfo = o;
        this.$apiCategory = i || 'default';
        var s = (0, r.aU)();
        r.aV.setBasicParams({
            xcx_trace_id: s,
            referAppId: (o && (0, r.k)(o, 'appid')) || 'unknow'
        });
        (function () {
            try {
                uni.onMemoryWarning(c);
            } catch (t) {
                console.log('CatchClause', t);
                console.log('CatchClause', t);
                var { stack: e, message: a } = t || {};
                if ((0, r.ay)(10)) {
                    (0, r.az)({
                        name: 'onMemoryWarning_catch',
                        page: e || a,
                        errorCode: 17726228,
                        module: r.aD.ROUTE
                    });
                }
            }
        })();
        (() => {
            if (uni.canIUse('getUpdateManager')) {
                var e = uni.getUpdateManager();
                if (e) {
                    e.onCheckForUpdate((e) => {
                        e.hasUpdate;
                    });
                    e.onUpdateReady(
                        (0, r._)(function () {
                            (0, r.aB)({
                                msg: 'forceUpdate ready',
                                data: {
                                    version: r.aI.version
                                }
                            });
                            var a = '';
                            return (0, r.G)(
                                (0, r.o)(
                                    function () {
                                        return (0, r.f)((0, r.E)().getStore(), function (t) {
                                            if (
                                                (function (e) {
                                                    if (void 0 === e) {
                                                        e = '';
                                                    }
                                                    var a = r.aI.version;
                                                    var [t = '', n = ''] = e.split(',');
                                                    if (!t && !n) {
                                                        return false;
                                                    }
                                                    var o = /^\d+\.\d+\.\d+$/;
                                                    return (
                                                        !(!o.test(t) || !o.test(n)) &&
                                                        (t ? (n ? (0, r.aK)(a, t) >= 0 && (0, r.aK)(a, n) <= 0 : (0, r.aK)(a, t) >= 0) : (0, r.aK)(a, n) <= 0)
                                                    );
                                                })((a = (t = t || {}).luckyVersion))
                                            ) {
                                                (0, r.aB)({
                                                    name: 'forceUpdate showModal',
                                                    msg: 'current version ' + r.aI.version + ', luckyVersion ' + a
                                                });
                                                uni.showModal({
                                                    title: '更新提示',
                                                    content: '新版本已经准备好，将为您重启应用',
                                                    showCancel: false,
                                                    success: (t) => {
                                                        if (t.confirm) {
                                                            (0, r.aB)({
                                                                name: 'forceUpdate apply',
                                                                msg: 'current version ' + r.aI.version + ', luckyVersion ' + a
                                                            });
                                                            e.applyUpdate();
                                                        }
                                                    }
                                                });
                                            }
                                        });
                                    },
                                    function (e) {
                                        (0, r.aJ)({
                                            name: 'forceUpdate error',
                                            msg: 'current version ' + r.aI.version + ', luckyVersion ' + a,
                                            e: e
                                        });
                                    }
                                )
                            );
                        })
                    );
                    e.onUpdateFailed(() => {
                        (0, r.h)({
                            title: '新版本下载失败',
                            icon: 'none'
                        });
                        (0, r.aJ)({
                            name: 'forceUpdate fail',
                            msg: 'current version ' + r.aI.version
                        });
                    });
                }
            }
        })();
        this.$fingerSdk = (0, r.aW)();
        this.$antiSdk = t.default.turtlemirror({
            serverTime: Date.now()
        });
        (0, r.aX)().then((e) => {
            (0, r.aY)({
                serverTime: e
            });
            this.updateAntiSkdServerTime(e);
        });
        (0, r.aZ)().init();
        r.J.listenOnce(14, () => {
            (0, r.b)({
                url: '/api/ktt_gateway/message/inner_notice/trigger_history_pop',
                $e: true,
                noRequestLog: true
            }).catch(r.e);
        });
        if (1154 !== n) {
            (0, r.a_)({
                success: (e) => {
                    (0, r.bw)(e);
                },
                fail() {
                    r.J.trigger('quietSignInComplete');
                }
            });
            r.J.listen('bSignIn', (e) => {
                var { hasMall: a, token: t, mallId: n, callback: o } = e;
                (0, r.aG)({
                    token: t,
                    hasMall: a,
                    mallId: n
                });
                d().catch(r.e);
                if (o) {
                    o();
                }
            });
            (0, r.a$)().then(() => {
                r.b0.init();
            });
            (0, r.b1)();
            (0, r.b2)({
                userNo: (0, r.ae)()
            });
        }
        this.addBasePerformanceLog();
        this.addLazyImportLog();
        this.getBaseInfo();
        r.w
            .getStorage({
                key: '88'
            })
            .then((e) => {
                var { data: a } = e;
                this.$titanHttpLocalDisable = a;
            })
            .catch(() => {});
        (0, r.b3)();
        g(p);
        g(u);
        g(h);
    },
    updateAntiSkdServerTime(e) {
        if (f) {
            clearTimeout(f);
        }
        e || (e = (0, r.am)() || Date.now());
        if (this.$antiSdk) {
            this.$antiSdk.updateServerTime(e);
        }
        f = setTimeout(() => {
            this.updateAntiSkdServerTime();
        }, 3600000);
    },
    getBaseInfo() {
        var e = (0, r.b4)();
        if (e) {
            (0, r.b5)((0, r.b6)(e));
            (0, r.b5)((0, r.b7)((0, r.b8)()));
            var a = e.platform && 'ios' === e.platform.toLowerCase();
            var t = e.platform && 'android' === e.platform.toLowerCase();
            var n = a || t;
            var o = e.model && -1 !== e.model.toLowerCase().indexOf('ipad');
            var i = e.screenHeight >= 812;
            var s = a && !o && i ? (0, r.ab)(34) : 0;
            var c = (0, r.H)();
            Object.assign(this.$appData, {
                areaBottom: s,
                isIOS: a,
                isAndroid: t,
                isMobile: n,
                isIpad: o,
                headerInfo: c
            });
        }
    },
    addBasePerformanceLog() {
        (0, r.K)({
            onceAppOnLaunch: true,
            type: 'app_launch'
        });
        if (uni.canIUse('getPerformance')) {
            var e = uni.getPerformance();
            if (!e.createObserver) {
                return;
            }
            var a = new s();
            this.perf = e.createObserver((e) => {
                var r = e.getEntries();
                var t = e.getEntriesByType('render');
                var n = e.getEntriesByType('navigation');
                if (t.length || n.length) {
                    a.listenPerformanceEntryChange(e.getEntries());
                }
                this.reportBatch(r);
            });
            var t = (0, r.b9)('2.24.0');
            this.perf.observe({
                entryTypes: t ? ['render', 'navigation', 'script', 'loadPackage'] : ['render', 'navigation', 'script']
            });
        }
    },
    reportBatch(e) {
        var t = {};
        var n = {};
        var o = {};
        var i = {};
        var s = {};
        var c = {};
        var d = {};
        var u = {};
        var l = {};
        var p = {};
        e.forEach((e) => {
            var { name: a, duration: r, path: g, moduleName: v, navigationType: h, packageName: f, referrerPath: m } = e;
            if (r) {
                switch (a) {
                    case 'appLaunch':
                        d.hasAppLaunch = true;
                        d.appLaunchPath = g;
                        d.appLaunchNavigationType = h;
                        u.appLaunchDuration = r;
                        break;
                    case 'firstRender':
                        o.hasFirstRender = true;
                        o.firstRenderPath = g;
                        i.firstRenderDuration = r;
                        break;
                    case 'route':
                        s.hasRoute = true;
                        s.routePath = g;
                        s.routeNavigationType = h;
                        c.routeDuration = r;
                        if (m) {
                            s.referrerPath = m;
                        }
                        s.routeSwitchLevel = r > 1000 ? 10 : Math.floor(r / 100);
                        break;
                    case 'evaluateScript':
                        t.hasEval = true;
                        if ('number' != typeof n.evaluateDuration) {
                            n.evaluateDuration = 0;
                        }
                        t.moduleName && v === t.moduleName ? (n.evaluateDuration += r) : t.moduleName || ((t.moduleName = v), (n.evaluateDuration += r));
                        break;
                    case 'downloadPackage':
                        l.hasDownloadPackage = true;
                        l.downloadPackageName = f;
                        p.downloadPackageDuration = r;
                }
            }
        });
        var g = {
            type: 'perf_batch_report',
            tags: a(
                a(a(a(a(a({}, t), o), s), d), l),
                {},
                {
                    env: this.env
                }
            ),
            longFields: a(a(a(a(a({}, n), i), c), u), p)
        };
        if (t.hasEval || o.hasFirstRender || s.hasRoute || d.hasAppLaunch || l.hasDownloadPackage) {
            (0, r.K)(g);
        }
    },
    addLazyImportLog() {
        if (uni.canIUse('onLazyLoadError')) {
            uni.offLazyLoadError();
            uni.onLazyLoadError((e) => {
                if (!(Math.random() > 0.05)) {
                    var { type: a, subpackage: t } = e || {};
                    var n = (t || []).join('__');
                    (0, r.ba)({
                        name: 'onLazyLoadError-' + a,
                        errorCode: 19216238,
                        error: e,
                        staticUrl: n,
                        pageUrl: (0, r.k)((0, r.ax)(), '$originUrl') || '',
                        module: r.aD.LAZY_LOAD
                    });
                }
            });
        }
    },
    onSign(e) {
        if (void 0 === e) {
            e = {};
        }
        var { uid: a, uin: t } = e;
        !(function (e) {
            try {
                var { path: a, query: t } = e || {};
                var n = (0, r.aN)(t || {});
                switch (a) {
                    case 'packageMain/pages/index/index':
                    case 'pages/activity/activity':
                        var { collection_activity_no: o } = n || {};
                        if (o) {
                            (0, r.aO)(n);
                        }
                }
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
                (0, r.aB)({
                    msg: 'launch preload error',
                    data: e
                });
            }
        })(this.$onLaunchOptions);
        (0, r.bb)(e);
        r.aV.setBasicParams({
            uin: t,
            user_id: a
        });
        (0, r.bc)({
            user_id: a
        });
        (0, r.bd)({
            forceUpdate: true
        })
            .then(() => {
                (0, r.b2)({
                    userNo: (0, r.ae)()
                });
            })
            .catch(r.e);
        (0, r.be)().catch(r.e);
        (0, r.bf)();
        m();
        (0, r.bg)()
            .getConfig({
                forceUpdate: true
            })
            .then((e) => {
                (0, r.bh)((0, r.k)(e, 'pmmErrFilter'));
            });
    },
    onSignInComplete() {
        (0, r.bi)();
    },
    judgePrivateMessage(e) {
        if (uni.authPrivateMessage && 'function' == typeof uni.authPrivateMessage) {
            uni.authPrivateMessage({
                shareTicket: e,
                success(a) {
                    (0, r.aB)({
                        name: 'app authPrivateMessage success',
                        e: a,
                        msg: e + ' app authPrivateMessage success'
                    });
                },
                fail(a) {
                    (0, r.aB)({
                        name: 'app authPrivateMessage fail',
                        e: a,
                        msg: e + ' app authPrivateMessage fail'
                    });
                }
            });
        }
    },
    onShow(e) {
        var a;
        null === (a = this.$fingerSdk) || void 0 === a || a.appShow();
        (0, r.bj)();
        var { path: t, scene: n, shareTicket: o = '', referrerInfo: i, apiCategory: s } = e;
        var c = (0, r.k)(i || {}, 'appId');
        this.$referrerInfo = i;
        this.$apiCategory = s || 'default';
        r.aV.setBasicParams(
            (0, r.r)({
                referAppId: c
            })
        );
        this.$isBanAutoRedirect = false;
        (1167 != +n && 1037 != +n) ||
            !c ||
            'wx57849631bb367f52' === c ||
            (0, r.bg)()
                .getConfig()
                .then((a) => {
                    var t = (0, r.k)(a, 'ban1167Appid.value') || [];
                    var n = t.find((e) => e.appid === c);
                    t.find((e) => e.white_appid === c) ||
                        ((n && (null == n ? void 0 : n.no_log)) ||
                            (0, r.aB)({
                                msg: 'app_onshow_ban_' + c,
                                data: {
                                    options: e,
                                    ban1167Appid: t,
                                    referAppId: c,
                                    isBan: n ? 'baned' : ''
                                }
                            }),
                        n &&
                            ((this.$isBanAutoRedirect = true),
                            (0, r.bk)({
                                url: r.L.index,
                                params: {
                                    show_ban_warning: 1
                                }
                            })));
                })
                .catch(r.e);
        if (1043 === n && c && -1 === ['wx5cbd018a2bc1c6e0', 'wx67252b464b11ae13'].indexOf(c)) {
            (0, r.bg)()
                .getConfig()
                .then((e) => {
                    var a = (0, r.k)(e, 'pass1043Appid.enable') || false;
                    var t = (0, r.k)(e, 'pass1043Appid.value') || [];
                    var n = (0, r.k)(e, 'pass1043Appid.type') || 0;
                    var o = -1 === t.indexOf(c);
                    if (a && o) {
                        (0, r.bk)(
                            0 === n
                                ? {
                                      url: r.L.index,
                                      params: {}
                                  }
                                : {
                                      url: r.L.forbiddenVisit,
                                      params: {
                                          text: ' '
                                      }
                                  }
                        );
                    }
                })
                .catch(r.e);
        }
        if (o) {
            this.judgePrivateMessage(o);
        }
        (0, r.bl)(e);
        if ('embedded' === this.$apiCategory && (getCurrentPages() || []).length <= 1) {
            var d = '/' !== t.slice(0, 1) ? '/' + t : t;
            if (d !== r.L.captain && d !== r.L.topicActivity) {
                this.$blockPageOnLoad = true;
                (0, r.bk)({
                    url: r.L.forbiddenVisit
                });
            }
        }
        (0, r.bm)();
    },
    onHide() {
        var e;
        null === (e = this.$fingerSdk) || void 0 === e || e.appHide();
        (0, r.bn)();
        (0, r.by)();
        r.aR.dispatch((0, r.bo)(void 0));
        r.aR.dispatch((0, r.bp)(void 0));
    },
    onError(e) {
        (0, r.az)({
            errorCode: 17726225,
            name: 'app.onError',
            page: e,
            module: r.aD.JS_ERROR
        });
    },
    onUnhandledRejection(e) {
        var { reason: a } = e || {};
        if (!(a instanceof r.bq)) {
            var t = (0, r.aF)(
                () =>
                    JSON.stringify({
                        reason: a
                    }),
                'unable_convert_json'
            );
            (0, r.br)(a, t) ||
                (0, r.bs)(a) ||
                (0, r.az)({
                    name: 'onUnhandledRejection',
                    error: a,
                    page: t,
                    errorCode: 17726226,
                    module: r.aD.GLOBAL_ERROR,
                    data: {
                        reason: t
                    }
                });
        }
    },
    onPageNotFound(e) {
        var a = (0, r.k)(e, 'query') || {};
        var t = (0, r.k)(e, 'path') || '';
        var n = (0, r.k)(e, 'isEntryPage');
        (0, r.az)({
            data: {
                isEntryPage: n,
                path: t,
                query: a
            },
            name: 'onPageNotFound',
            page: t,
            errorCode: 17726227,
            module: r.aD.ROUTE
        });
        if ('/' !== t.slice(0, 1)) {
            t = '/' + t;
        }
        Object.values(r.L).includes(t)
            ? (0, r.bk)({
                  url: t,
                  params: a
              })
            : (0, r.bk)({
                  url: r.L.index
              });
    },
    error: r.aJ
});
</script>
<style></style>
