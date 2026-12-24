$gwx4_XC_36 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx4_XC_36 || [];
        function gz$gwx4_XC_36_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx4_XC_36_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx4_XC_36_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx4_XC_36_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'closeDialog']);
                Z([1, false]);
                Z([3, 'inner']);
                Z([3, 'jy']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'backDialogInfo']], [3, 'type']],
                    [[6], [[7], [3, 'BACK_DIALOG_MAP']], [3, 'COUPON']]
                ]);
                Z([3, 'right']);
                Z([[6], [[7], [3, 'organizer']], [3, 'avatar']]);
                Z([3, 'h']);
                Z([[7], [3, 'endTime']]);
                Z([[7], [3, 'startTime']]);
                Z([3, 'j4']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'backDialogInfo']], [3, 'type']],
                    [[6], [[7], [3, 'BACK_DIALOG_MAP']], [3, 'ACTIVITY_COMING_TO_END']]
                ]);
                Z([
                    [2, '&&'],
                    [[6], [[7], [3, 'backDialogInfo']], [3, 'groupLabelList']],
                    [
                        [2, '>'],
                        [[6], [[6], [[7], [3, 'backDialogInfo']], [3, 'groupLabelList']], [3, 'length']],
                        [1, 0]
                    ]
                ]);
                Z(z[8]);
                Z(z[9]);
                Z([3, 'j9']);
                Z([[7], [3, 'pageViewCount']]);
                Z([3, 'kb']);
                Z([3, 'wx/e10b']);
                Z([3, 'kc']);
                Z(z[8]);
                Z([3, 'kf']);
                Z([3, 'ke']);
                Z([3, 'kd']);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'backDialogInfo']], [3, 'type']],
                    [[6], [[7], [3, 'BACK_DIALOG_MAP']], [3, 'MEMBERS_MORE_THAN_THREE']]
                ]);
                Z(z[12]);
                Z([3, 'jv']);
                Z([[6], [[7], [3, 'backDialogInfo']], [3, 'defaultAvatarList']]);
                Z([3, '*this']);
                Z([[7], [3, 'item']]);
                Z(z[7]);
                Z([3, 'wx/5658']);
                Z([3, 'j-']);
            })(__WXML_GLOBAL__.ops_cached.$gwx4_XC_36_1);
            return __WXML_GLOBAL__.ops_cached.$gwx4_XC_36_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx4_XC_36 = z;
        __WXML_GLOBAL__.ops_init.$gwx4_XC_36 = true;
        var x = ['./activityAsy/a/4.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx4_XC_36_1();
            var fCQ = _mz(z, 'c', ['bind:close', 0, 'canBgClose', 1, 'closeType', 1], [], e, s, gg);
            var cDQ = _n('v');
            _rz(z, cDQ, 'class', 3, e, s, gg);
            var hEQ = _v();
            _(cDQ, hEQ);
            if (_oz(z, 4, e, s, gg)) {
                hEQ.wxVkey = 1;
                var oFQ = _n('v');
                _rz(z, oFQ, 'class', 5, e, s, gg);
                var cGQ = _mz(z, 'a', ['src', 6, 'vClass', 1], [], e, s, gg);
                _(oFQ, cGQ);
                var oHQ = _mz(z, 'q', ['endTime', 8, 'startTime', 1, 'timeWrapStyle', 2], [], e, s, gg);
                _(oFQ, oHQ);
                _(hEQ, oFQ);
            } else if (_oz(z, 11, e, s, gg)) {
                hEQ.wxVkey = 2;
                var lIQ = _v();
                _(hEQ, lIQ);
                if (_oz(z, 12, e, s, gg)) {
                    lIQ.wxVkey = 1;
                    var aJQ = _mz(z, 'q', ['endTime', 13, 'startTime', 1, 'timeWrapStyle', 2], [], e, s, gg);
                    _(lIQ, aJQ);
                } else {
                    lIQ.wxVkey = 2;
                    var tKQ = _v();
                    _(lIQ, tKQ);
                    if (_oz(z, 16, e, s, gg)) {
                        tKQ.wxVkey = 1;
                    }
                    var eLQ = _n('v');
                    _rz(z, eLQ, 'class', 17, e, s, gg);
                    var bMQ = _mz(z, 'a', ['src', 18, 'vClass', 1], [], e, s, gg);
                    _(eLQ, bMQ);
                    var oNQ = _mz(z, 'q', ['endTime', 20, 'splitStyle', 1, 'stressStyle', 2, 'timeWrapStyle', 3], [], e, s, gg);
                    _(eLQ, oNQ);
                    _(lIQ, eLQ);
                    tKQ.wxXCkey = 1;
                }
                lIQ.wxXCkey = 1;
                lIQ.wxXCkey = 3;
                lIQ.wxXCkey = 3;
            } else if (_oz(z, 24, e, s, gg)) {
                hEQ.wxVkey = 3;
                var xOQ = _v();
                _(hEQ, xOQ);
                if (_oz(z, 25, e, s, gg)) {
                    xOQ.wxVkey = 1;
                } else {
                    xOQ.wxVkey = 2;
                    var oPQ = _n('v');
                    _rz(z, oPQ, 'class', 26, e, s, gg);
                    var fQQ = _v();
                    _(oPQ, fQQ);
                    var cRQ = function (oTQ, hSQ, cUQ, gg) {
                        var lWQ = _mz(z, 'a', ['src', 29, 'vClass', 1], [], oTQ, hSQ, gg);
                        _(cUQ, lWQ);
                        return cUQ;
                    };
                    fQQ.wxXCkey = 4;
                    _2z(z, 27, cRQ, e, s, gg, fQQ, 'item', 'index', '*this');
                    var aXQ = _mz(z, 'a', ['src', 31, 'vClass', 1], [], e, s, gg);
                    _(oPQ, aXQ);
                    _(xOQ, oPQ);
                }
                xOQ.wxXCkey = 1;
                xOQ.wxXCkey = 3;
            } else {
                hEQ.wxVkey = 4;
            }
            hEQ.wxXCkey = 1;
            hEQ.wxXCkey = 3;
            hEQ.wxXCkey = 3;
            hEQ.wxXCkey = 3;
            _(fCQ, cDQ);
            _(r, fCQ);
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
                g = '$gwx4_XC_36';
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
    $gwx4_XC_36();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['activityAsy/a/4.wxml'] = [$gwx4_XC_36, './activityAsy/a/4.wxml'];
} else {
    __wxAppCode__['activityAsy/a/4.wxml'] = $gwx4_XC_36('./activityAsy/a/4.wxml');
}
__wxRoute = 'activityAsy/a/4';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'activityAsy/a/4.js';
define(
    'activityAsy/a/4.js',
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

        var e = require('../../c');
        (0, e.p)({
            p: {
                backDialogInfo: [
                    3,
                    {},
                    function (e) {
                        this.getServerTime();
                        if (e.type) {
                            this.imprTracking(e.type);
                        }
                    }
                ],
                organizer: [3, {}],
                pageViewCount: [1, 0],
                endTime: [1, 0],
                startTime: [1, 0]
            },
            componentId: e.al.activityBack,
            d: {
                BACK_DIALOG_MAP: {
                    COUPON: 1,
                    ACTIVITY_COMING_TO_END: 2,
                    MEMBERS_MORE_THAN_THREE: 3,
                    NORMAL: 4
                },
                serverTime: 0
            },
            m: {
                getServerTime() {
                    var a = (0, e.am)();
                    this.s({
                        serverTime: a
                    });
                },
                closeDialog() {
                    this.$click({
                        page_el_sn: 5554535,
                        extParams: {
                            coupon_type: this.backDialogInfo.type
                        }
                    });
                    this.t('close');
                },
                handleBack() {
                    this.$click({
                        page_el_sn: 5554534,
                        extParams: {
                            coupon_type: this.backDialogInfo.type
                        }
                    });
                    (0, e.an)();
                },
                imprTracking(e) {
                    this.$impr({
                        page_el_sn: 5554533,
                        extParams: {
                            coupon_type: e
                        }
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'activityAsy/a/4.js'
    }
);
require('./activityAsy/a/4.js');
