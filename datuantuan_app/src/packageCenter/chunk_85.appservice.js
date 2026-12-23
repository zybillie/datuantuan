$gwx8_XC_94 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx8_XC_94 || [];
        function gz$gwx8_XC_94_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_94_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_94_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_94_1 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_94_1);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_94_1;
        }
        function gz$gwx8_XC_94_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx8_XC_94_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx8_XC_94_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx8_XC_94_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '隐私设置']);
                Z([3, 'handleSwitch']);
                Z([[6], [[6], [[7], [3, 'settingMap']], [3, 'fansStatShowMod']], [3, 'value']]);
                Z([3, '关闭后，团长主页、团详情页将不展示该数据']);
                Z([3, 'fansStatShowMod']);
                Z([3, '展示成员数、跟团人次']);
                Z([[7], [3, 'showCaptLevelEntryInSetting']]);
                Z(z[2]);
                Z([[6], [[6], [[7], [3, 'settingMap']], [3, 'showCaptLevelToC']], [3, 'value']]);
                Z([3, '关闭后，别人将无法看到你的带货等级']);
                Z([3, 'showCaptLevelToC']);
                Z([3, '展示带货等级']);
            })(__WXML_GLOBAL__.ops_cached.$gwx8_XC_94_2);
            return __WXML_GLOBAL__.ops_cached.$gwx8_XC_94_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx8_XC_94 = z;
        __WXML_GLOBAL__.ops_init.$gwx8_XC_94 = true;
        var x = ['./packageCenter/pages/privacySetting/a/a.wxml', './packageCenter/pages/privacySetting/privacySetting.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx8_XC_94_1();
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
            var z = gz$gwx8_XC_94_2();
            var c5SC = _n('r');
            _rz(z, c5SC, 'style', 0, e, s, gg);
            var l7SC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(c5SC, l7SC);
            var a8SC = _mz(z, 'kr', ['bind:switch', 2, 'checked', 1, 'desc', 2, 'name', 3, 'title', 4], [], e, s, gg);
            _(c5SC, a8SC);
            var o6SC = _v();
            _(c5SC, o6SC);
            if (_oz(z, 7, e, s, gg)) {
                o6SC.wxVkey = 1;
                var t9SC = _mz(z, 'kr', ['bind:switch', 8, 'checked', 1, 'desc', 2, 'name', 3, 'title', 4], [], e, s, gg);
                _(o6SC, t9SC);
            }
            o6SC.wxXCkey = 1;
            o6SC.wxXCkey = 3;
            _(r, c5SC);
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
                g = '$gwx8_XC_94';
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
    $gwx8_XC_94();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/privacySetting/a/a.wxml'] = [$gwx8_XC_94, './packageCenter/pages/privacySetting/a/a.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/privacySetting/a/a.wxml'] = $gwx8_XC_94('./packageCenter/pages/privacySetting/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCenter/pages/privacySetting/privacySetting.wxml'] = [$gwx8_XC_94, './packageCenter/pages/privacySetting/privacySetting.wxml'];
} else {
    __wxAppCode__['packageCenter/pages/privacySetting/privacySetting.wxml'] = $gwx8_XC_94('./packageCenter/pages/privacySetting/privacySetting.wxml');
}
__wxRoute = 'packageCenter/pages/privacySetting/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/privacySetting/a/a.js';
define(
    'packageCenter/pages/privacySetting/a/a.js',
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

        (0, require('../../../../c').p)({
            p: {
                name: String,
                title: [0, ''],
                desc: [0, ''],
                checked: [2, false]
            },
            m: {
                handleSwitch() {
                    this.t('switch', {
                        value: !this.checked,
                        name: this.name
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageCenter/pages/privacySetting/a/a.js'
    }
);
require('./packageCenter/pages/privacySetting/a/a.js');
__wxRoute = 'packageCenter/pages/privacySetting/privacySetting';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCenter/pages/privacySetting/privacySetting.js';
define(
    'packageCenter/pages/privacySetting/privacySetting.js',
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

        var e = require('../../../@babel/runtime/a');
        var t = require('../../../c');
        var a = require('../../$/a5');
        var n = require('../../c');
        var o = {
            fansStatShowMod: {
                value: false,
                type: Number
            },
            showCaptLevelToC: {
                value: false,
                type: Boolean,
                openToast: '对外展示带货等级已打开',
                closeToast: '对外展示带货等级已关闭，仅自己可见'
            }
        };
        (0, a.p)({
            pageProperties: n.cq,
            data: {
                settingMap: o,
                isSelected: true,
                showCaptLevelEntryInSetting: false
            },
            onLoad() {
                var that = this;
                this.$eventChannel.once(309, function (t) {
                    if (void 0 === t) {
                        t = {};
                    }
                    var { settingMap: a } = that;
                    var { showCaptLevelEntryInSetting: n } = t;
                    Object.keys(t).forEach((e) => {
                        if (a[e]) {
                            a[e].value = t[e];
                        }
                    });
                    that.setData({
                        settingMap: a,
                        showCaptLevelEntryInSetting: n
                    });
                });
            },
            handleSwitch: (0, t._)(function (a) {
                var that = this;
                var { value: i, name: s } = (0, t.g)(a);
                var r = o[s];
                var { type: c } = r;
                var l = i;
                if (c === Number) {
                    l = +i;
                }
                return (0, t.G)(
                    (0, t.o)(
                        function () {
                            return (0, t.f)(
                                (0, t.ct)({
                                    data: e({}, s, l)
                                }),
                                function (t) {
                                    if (t) {
                                        var a = r[i ? 'openToast' : 'closeToast'];
                                        that.$showToast({
                                            title: a || '修改成功',
                                            icon: 'none'
                                        });
                                        that.setData(e({}, 'settingMap.' + s + '.value', i));
                                    }
                                }
                            );
                        },
                        function () {
                            that.$showToast({
                                title: '修改失败',
                                icon: 'none'
                            });
                        }
                    )
                );
            }),
            goToCargoGrade() {
                this.$eventChannel.cancel(315);
                this.$eventChannel.once(315, (e) => {
                    this.setData(e);
                });
                (0, t.O)({
                    url: t.L.cargoGrade
                });
            },
            onUnload() {
                this.$eventChannel.cancel(315);
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCenter/pages/privacySetting/privacySetting.js'
    }
);
require('./packageCenter/pages/privacySetting/privacySetting.js');
