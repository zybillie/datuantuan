$gwx8_XC_1 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_1 || [];
        function gz$gwx8_XC_1_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleClose']);
                Z([[7], [3, 'show']]);
                Z([3, '切换店铺营业状态']);
                Z([3, 'rs']);
                Z([3, 'body']);
                Z([3, 'br4']);
                Z([3, 'aeV']);
                Z([3, 'rt']);
                Z([[6], [[7], [3, 'MALL_STATUS']], [3, 'ACTIVE']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [[6], [[7], [3, 'MALL_STATUS']], [3, 'ACTIVE']]
                ]);
                Z(z[6]);
                Z(z[7]);
                Z([[6], [[7], [3, 'MALL_STATUS']], [3, 'PAUSED']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'status']],
                    [[6], [[7], [3, 'MALL_STATUS']], [3, 'PAUSED']]
                ]);
                Z([3, '138']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_1;
        }
        function gz$gwx8_XC_1_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_1_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '店铺设置']);
                Z([
                    [2, '==='],
                    [[7], [3, 'mallBizStatus']],
                    [[6], [[7], [3, 'MALL_STATUS']], [3, 'ACTIVE']]
                ]);
                Z([3, 'des']);
                Z([[7], [3, 'mallPhpEntEnable']]);
                Z([3, 'slectEntranceStyle']);
                Z([3, 'item']);
                Z([1, 0]);
                Z([3, 'left']);
                Z([
                    [2, '==='],
                    [[7], [3, 'mallPhpEntLayout']],
                    [1, 0]
                ]);
                Z([3, 'wx/a00b']);
                Z([3, 'dev']);
                Z(z[4]);
                Z(z[5]);
                Z(z[6]);
                Z([1, 1]);
                Z([
                    [2, '==='],
                    [[7], [3, 'mallPhpEntLayout']],
                    [1, 1]
                ]);
                Z([3, 'wx/f4bc']);
                Z([3, 'dew']);
                Z([3, '_wxModal']);
                Z([3, 'toggleMallStatusPanelShow']);
                Z([3, 'setMallBizStatus']);
                Z([[7], [3, 'mallBizStatus']]);
                Z([[7], [3, 'showMallStatusPanel']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_1_2);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_1_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_1 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_1 = true;
        var x = ['./packageCenter/$/bz.wxml', './packageCenter/pages/setActivityMallEntrance/setActivityMallEntrance.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_1_1();
            var o0Y = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var fAZ = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var cBZ = _n('v');
            _rz(z, cBZ, 'class', 5, e, s, gg);
            var hCZ = _mz(z, 'v', ['bind:tap', 6, 'class', 1, 'data-value', 2], [], e, s, gg);
            var oDZ = _n('m');
            _rz(z, oDZ, 'select', 9, e, s, gg);
            _(hCZ, oDZ);
            _(cBZ, hCZ);
            var cEZ = _mz(z, 'v', ['bind:tap', 10, 'class', 1, 'data-value', 2], [], e, s, gg);
            var oFZ = _n('m');
            _rz(z, oFZ, 'select', 13, e, s, gg);
            _(cEZ, oFZ);
            _(cBZ, cEZ);
            _(fAZ, cBZ);
            var lGZ = _n('t');
            _(fAZ, lGZ);
            var aHZ = _n('t');
            _rz(z, aHZ, 'deltaHeight', 14, e, s, gg);
            _(fAZ, aHZ);
            _(o0Y, fAZ);
            _(r, o0Y);
            var tIZ = _n('an');
            _rz(z, tIZ, 'id', 15, e, s, gg);
            _(r, tIZ);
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
            var z = gz$gwx8_XC_1_2();
            var bKZ = _n('r');
            _rz(z, bKZ, 'style', 0, e, s, gg);
            var xMZ = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(bKZ, xMZ);
            var oLZ = _v();
            _(bKZ, oLZ);
            if (_oz(z, 2, e, s, gg)) {
                oLZ.wxVkey = 1;
                var oNZ = _n('v');
                _rz(z, oNZ, 'class', 3, e, s, gg);
                var fOZ = _v();
                _(oNZ, fOZ);
                if (_oz(z, 4, e, s, gg)) {
                    fOZ.wxVkey = 1;
                    var hQZ = _mz(z, 'v', ['bind:tap', 5, 'class', 1, 'data-status', 2], [], e, s, gg);
                    var oRZ = _mz(z, 'v', ['bind:ds', -1, 'class', 8], [], e, s, gg);
                    var cSZ = _n('m');
                    _rz(z, cSZ, 'select', 9, e, s, gg);
                    _(oRZ, cSZ);
                    _(hQZ, oRZ);
                    var oTZ = _mz(z, 'a', ['src', 10, 'vClass', 1], [], e, s, gg);
                    _(hQZ, oTZ);
                    _(fOZ, hQZ);
                }
                var cPZ = _v();
                _(oNZ, cPZ);
                if (_oz(z, 12, e, s, gg)) {
                    cPZ.wxVkey = 1;
                    var lUZ = _mz(z, 'v', ['bind:tap', 13, 'class', 1, 'data-status', 2], [], e, s, gg);
                    var aVZ = _n('m');
                    _rz(z, aVZ, 'select', 16, e, s, gg);
                    _(lUZ, aVZ);
                    var tWZ = _mz(z, 'a', ['src', 17, 'vClass', 1], [], e, s, gg);
                    _(lUZ, tWZ);
                    _(cPZ, lUZ);
                }
                fOZ.wxXCkey = 1;
                fOZ.wxXCkey = 3;
                cPZ.wxXCkey = 1;
                cPZ.wxXCkey = 3;
                _(oLZ, oNZ);
            }
            var eXZ = _n('t');
            _(bKZ, eXZ);
            var bYZ = _n('an');
            _rz(z, bYZ, 'id', 19, e, s, gg);
            _(bKZ, bYZ);
            var oZZ = _mz(z, 'kw', ['bind:close', 20, 'bind:succeed', 1, 'mallBizStatus', 2, 'show', 3], [], e, s, gg);
            _(bKZ, oZZ);
            oLZ.wxXCkey = 1;
            oLZ.wxXCkey = 3;
            _(r, bKZ);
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
                g = '$gwx8_XC_1';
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
    $gwx8_XC_1();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/$/bz.wxml'] = [$gwx8_XC_1, './packageCenter/$/bz.wxml'];
} else {
    __wxAppCode__['packageCenter/$/bz.wxml'] = $gwx8_XC_1('./packageCenter/$/bz.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/setActivityMallEntrance/setActivityMallEntrance.wxml'] = [
        $gwx8_XC_1,
        './packageCenter/pages/setActivityMallEntrance/setActivityMallEntrance.wxml'
    ];
} else {
    __wxAppCode__['packageCenter/pages/setActivityMallEntrance/setActivityMallEntrance.wxml'] = $gwx8_XC_1(
        './packageCenter/pages/setActivityMallEntrance/setActivityMallEntrance.wxml'
    );
}
__wxRoute = 'packageCenter/$/bz';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/$/bz.js';
define(
    'packageCenter/$/bz.js',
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

        var t = require('../../c');
        var s = require('gs');
        (0, t.p)({
            p: {
                show: [2, false],
                mallBizStatus: [
                    1,
                    s.M.ACTIVE,
                    function (t) {
                        this.s({
                            status: t
                        });
                    }
                ]
            },
            d: {
                MALL_STATUS: s.M,
                status: s.M.ACTIVE
            },
            m: {
                handleClose() {
                    this.t('close');
                },
                aeV(s) {
                    var { value: a } = (0, t.g)(s);
                    this.s({
                        status: a
                    });
                },
                setMallBizStatus: (0, t._)(function () {
                    var that = this;
                    var { status: e, mallBizStatus: i } = that;
                    var n = true;
                    return (0, t.d)(
                        function () {
                            if (e === s.M.PAUSED) {
                                return (0, t.f)(
                                    that.$showModal({
                                        title: '确定切换为“暂停营业”吗？',
                                        content: '暂停营业后，团长主页和团购详情页将隐藏店铺入口，团员不可查看店铺',
                                        cancelText: '暂不切换',
                                        confirmText: '确定'
                                    }),
                                    function (t) {
                                        n = (t || {}).confirm;
                                    }
                                );
                            }
                        },
                        function () {
                            if (n) {
                                var u = true;
                                return (0, t.d)(
                                    function () {
                                        if (e !== i) {
                                            return (0, t.f)(
                                                (0, t.ct)({
                                                    data: {
                                                        mallBizStatus: e
                                                    }
                                                }).catch((t) => {
                                                    that.$showToast({
                                                        title: t.errorMsg || '网络异常，请稍后重试'
                                                    });
                                                }),
                                                function (t) {
                                                    u = t;
                                                }
                                            );
                                        }
                                    },
                                    function () {
                                        if (u) {
                                            that.$showToast({
                                                title: '店铺已' + (e === s.M.PAUSED ? '暂停' : '开始') + '营业'
                                            });
                                            that.t('succeed', {
                                                status: e
                                            });
                                            that.handleClose();
                                        }
                                    }
                                );
                            }
                        }
                    );
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/$/bz.js'
    }
);
require('./packageCenter/$/bz.js');
__wxRoute = 'packageCenter/pages/setActivityMallEntrance/setActivityMallEntrance';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/setActivityMallEntrance/setActivityMallEntrance.js';
define(
    'packageCenter/pages/setActivityMallEntrance/setActivityMallEntrance.js',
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

        var t = require('../../../@babel/runtime/w');
        var a = require('../../../@babel/runtime/a');
        var l = require('../../../c');
        var n = require('../../$/a5');
        var e = require('../../$/kq');
        var i = require('../../c');
        var r = require('../../$/gs');
        var u = 5;
        var o = {
            TOP: 0,
            BOTTOM: 1
        };
        var s = {
            default: 0,
            hasGoods: 1
        };
        (0, n.p)({
            pageProperties: i.cX,
            data: {
                LAYOUT_TYPE: o,
                MALL_STATUS: r.M,
                mallEntranceEnable: true,
                mallEntranceLayout: o.TOP,
                mallPhpEntLayout: s.default,
                mallPhpEntEnable: true,
                mallBizStatus: r.M.ACTIVE,
                limitMallGoodsNum: u,
                showMallStatusPanel: false
            },
            onLoad: (0, l._)(function () {
                this.getLimitGoodsNum();
                this.getSettingData();
                return (0, l.f)();
            }),
            getLimitGoodsNum: (0, l._)(function () {
                var that = this;
                return (0, l.f)((0, l.bg)().getConfig(), function (a) {
                    var { activityMallEntrance: l } = a || {};
                    var { minGoodsNum: n = u } = l || {};
                    that.setData({
                        limitMallGoodsNum: n
                    });
                });
            }),
            getSettingData() {
                (0, e.g)({
                    data: {
                        settingGroup: 7
                    }
                })
                    .then((t) => {
                        var {
                            mallPhpEntEnable: a = true,
                            mallBizStatus: l = r.M.ACTIVE,
                            mallPhpEntLayout: n = s.default,
                            mallEntranceSetting: { mallEntranceEnable: e = true, mallEntranceLayout: i = o.TOP } = {}
                        } = (null == t ? void 0 : t.result) || {};
                        this.setData({
                            mallEntranceEnable: e,
                            mallPhpEntLayout: n,
                            mallEntranceLayout: i,
                            mallPhpEntEnable: a,
                            mallBizStatus: l
                        });
                    })
                    .catch(l.e);
            },
            handleSwitchChange: (0, l._)(function (t) {
                var that = this;
                var { key: e } = (0, l.g)(t);
                return (0, l.D)(function () {
                    if (e !== that[e]) {
                        var t = !that[e];
                        return (0, l.f)(that.handleSubmit(a({}, e, t)), function (l) {
                            if (l) {
                                that.setData(a({}, e, t));
                            }
                        });
                    }
                });
            }),
            slectEntranceStyle: (0, l._)(function (t) {
                var that = this;
                var { status: n } = (0, l.g)(t);
                var { mallPhpEntLayout: e } = that;
                return (0, l.D)(function () {
                    if (e !== n) {
                        return (0, l.f)(
                            that.handleSubmit({
                                mallPhpEntLayout: n
                            }),
                            function (t) {
                                if (t) {
                                    that.setData({
                                        mallPhpEntLayout: n
                                    });
                                }
                            }
                        );
                    }
                });
            }),
            toggleMallStatusPanelShow() {
                var { showMallStatusPanel: t } = this;
                this.setData({
                    showMallStatusPanel: !t
                });
            },
            setMallBizStatus: (0, l._)(function (t) {
                var { status: a } = (0, l.g)(t);
                this.setData({
                    mallBizStatus: a
                });
                return (0, l.f)();
            }),
            handleSubmit: (0, l._)(function (a) {
                var that = this;
                var { mallEntranceEnable: e, mallEntranceLayout: i, mallPhpEntEnable: r } = that;
                var u = t(
                    {
                        mallPhpEntEnable: r,
                        mallEntranceEnable: e,
                        mallEntranceLayout: i
                    },
                    a
                );
                return (0, l.f)(
                    (0, l.ct)({
                        data: u
                    }).catch((t) => {
                        that.$showToast({
                            title: t.errorMsg || '网络错误，请稍后重试'
                        });
                    }),
                    function (t) {
                        if (t) {
                            that.$showToast({
                                title: '设置成功'
                            });
                            l.J.trigger('editChainDetail', {});
                            u.mallEntranceEnable ||
                                u.mallPhpEntEnable ||
                                setTimeout(() => {
                                    that.$showModal({
                                        content: '团长主页的店铺入口已关闭，团员无法查看店铺',
                                        confirmText: '我知道了',
                                        showCancel: false
                                    });
                                }, 1000);
                        }
                        return t;
                    }
                );
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/setActivityMallEntrance/setActivityMallEntrance.js'
    }
);
require('./packageCenter/pages/setActivityMallEntrance/setActivityMallEntrance.js');
