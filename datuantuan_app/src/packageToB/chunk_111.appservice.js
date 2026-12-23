$gwx7_XC_15 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_15 || [];
        function gz$gwx7_XC_15_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_15_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_15_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_15_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '用户画像']);
                Z([[7], [3, 'isEmpty']]);
                Z([3, 'gxn']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'sexList']],
                    [[6], [[7], [3, 'sexList']], [3, 'length']]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'srcList']],
                    [[6], [[7], [3, 'srcList']], [3, 'length']]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'userList']],
                    [[6], [[7], [3, 'userList']], [3, 'length']]
                ]);
                Z(z[6]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'prvnList']],
                    [[6], [[7], [3, 'prvnList']], [3, 'length']]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'cityList']],
                    [[6], [[7], [3, 'cityList']], [3, 'length']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_15_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_15_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_15 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_15 = true;
        var x = ['./packageToB/pages/userProfile/userProfile.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_15_1();
            var aLO = _n('r');
            _rz(z, aLO, 'style', 0, e, s, gg);
            var eNO = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(aLO, eNO);
            var tMO = _v();
            _(aLO, tMO);
            if (_oz(z, 2, e, s, gg)) {
                tMO.wxVkey = 1;
            } else {
                tMO.wxVkey = 2;
                var bOO = _n('v');
                _rz(z, bOO, 'class', 3, e, s, gg);
                var oPO = _v();
                _(bOO, oPO);
                if (_oz(z, 4, e, s, gg)) {
                    oPO.wxVkey = 1;
                }
                var xQO = _v();
                _(bOO, xQO);
                if (_oz(z, 5, e, s, gg)) {
                    xQO.wxVkey = 1;
                }
                var oRO = _v();
                _(bOO, oRO);
                if (_oz(z, 6, e, s, gg)) {
                    oRO.wxVkey = 1;
                    var hUO = _v();
                    _(oRO, hUO);
                    if (_oz(z, 7, e, s, gg)) {
                        hUO.wxVkey = 1;
                    }
                    hUO.wxXCkey = 1;
                }
                var fSO = _v();
                _(bOO, fSO);
                if (_oz(z, 8, e, s, gg)) {
                    fSO.wxVkey = 1;
                }
                var cTO = _v();
                _(bOO, cTO);
                if (_oz(z, 9, e, s, gg)) {
                    cTO.wxVkey = 1;
                }
                oPO.wxXCkey = 1;
                xQO.wxXCkey = 1;
                oRO.wxXCkey = 1;
                fSO.wxXCkey = 1;
                cTO.wxXCkey = 1;
                _(tMO, bOO);
            }
            tMO.wxXCkey = 1;
            _(r, aLO);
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
                g = '$gwx7_XC_15';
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
    $gwx7_XC_15();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/pages/userProfile/userProfile.wxml'] = [$gwx7_XC_15, './packageToB/pages/userProfile/userProfile.wxml'];
} else {
    __wxAppCode__['packageToB/pages/userProfile/userProfile.wxml'] = $gwx7_XC_15('./packageToB/pages/userProfile/userProfile.wxml');
}
__wxRoute = 'packageToB/pages/userProfile/userProfile';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/pages/userProfile/userProfile.js';
define(
    'packageToB/pages/userProfile/userProfile.js',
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
        var e = require('../../../c');
        var i = require('../../$/a5');
        var r = require('../../c');
        var s = (t) => (t.percent && (t.percentStr = (0, e.jK)(t.percent)), t);
        (0, i.p)({
            pageProperties: r.ej,
            data: {
                isEmpty: false,
                sexList: [],
                srcList: [],
                userList: [],
                prvnList: [],
                cityList: []
            },
            onLoad() {
                this.activityNo = this.$query.collection_activity_no;
                this.getUserProfile().catch(e.e);
            },
            getUserProfile: (0, e._)(function () {
                var that = this;
                return (0, e.G)(
                    (0, e.o)(function () {
                        return (0, e.f)(
                            (0, e.b)(
                                t(
                                    t({}, r.ek),
                                    {},
                                    {
                                        data: {
                                            activity_no: that.activityNo
                                        }
                                    }
                                )
                            ),
                            function (t) {
                                var { sexList: e = [], srcList: r = [], userList: n = [], prvnList: a = [], cityList: c = [] } = t;
                                var p = !(e.length || r.length || n.length || a.length || c.length);
                                that.setData({
                                    isEmpty: p,
                                    sexList: e.map(s),
                                    srcList: r.map(s),
                                    userList: n.map(s),
                                    prvnList: a.map(s),
                                    cityList: c.map(s)
                                });
                            }
                        );
                    }, e.q)
                );
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToB/pages/userProfile/userProfile.js'
    }
);
require('./packageToB/pages/userProfile/userProfile.js');
