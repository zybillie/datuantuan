$gwx7_XC_34 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx7_XC_34 || [];
        function gz$gwx7_XC_34_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx7_XC_34_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx7_XC_34_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx7_XC_34_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'handleItemClick']);
                Z([3, 'bsh']);
                Z([[7], [3, 'item']]);
                Z([[6], [[7], [3, 'item']], [3, 'avatar']]);
                Z([3, 'gej']);
                Z([3, 'gek']);
                Z([3, 'gem']);
                Z([
                    [2, '!'],
                    [
                        [2, '!'],
                        [[6], [[7], [3, 'item']], [3, 'remark']]
                    ]
                ]);
                Z([[6], [[7], [3, 'item']], [3, 'vipTagImg']]);
                Z([[6], [[7], [3, 'item']], [3, 'isSubscribe']]);
                Z([[6], [[7], [3, 'item']], [3, 'recentVisitStr']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx7_XC_34_1);
            return __WXML_GLOBAL__.ops_cached.$gwx7_XC_34_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx7_XC_34 = z;
        __WXML_GLOBAL__.ops_init.$gwx7_XC_34 = true;
        var x = ['./packageToB/a/m/a.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx7_XC_34_1();
            var lKGB = _mz(z, 'v', ['bindtap', 0, 'class', 1, 'data-item', 1], [], e, s, gg);
            var aLGB = _mz(z, 'a', ['src', 3, 'vClass', 1], [], e, s, gg);
            _(lKGB, aLGB);
            var tMGB = _n('v');
            _rz(z, tMGB, 'class', 5, e, s, gg);
            var bOGB = _n('v');
            _rz(z, bOGB, 'class', 6, e, s, gg);
            var oPGB = _v();
            _(bOGB, oPGB);
            if (_oz(z, 7, e, s, gg)) {
                oPGB.wxVkey = 1;
            }
            var xQGB = _v();
            _(bOGB, xQGB);
            if (_oz(z, 8, e, s, gg)) {
                xQGB.wxVkey = 1;
            }
            var oRGB = _v();
            _(bOGB, oRGB);
            if (_oz(z, 9, e, s, gg)) {
                oRGB.wxVkey = 1;
            }
            oPGB.wxXCkey = 1;
            xQGB.wxXCkey = 1;
            oRGB.wxXCkey = 1;
            _(tMGB, bOGB);
            var eNGB = _v();
            _(tMGB, eNGB);
            if (_oz(z, 10, e, s, gg)) {
                eNGB.wxVkey = 1;
            }
            eNGB.wxXCkey = 1;
            _(lKGB, tMGB);
            _(r, lKGB);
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
                g = '$gwx7_XC_34';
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
    $gwx7_XC_34();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToB/a/m/a.wxml'] = [$gwx7_XC_34, './packageToB/a/m/a.wxml'];
} else {
    __wxAppCode__['packageToB/a/m/a.wxml'] = $gwx7_XC_34('./packageToB/a/m/a.wxml');
}
__wxRoute = 'packageToB/a/m/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToB/a/m/a.js';
define(
    'packageToB/a/m/a.js',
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

        var e = require('../../../c');
        var t = require('../../c');
        export default {
            data() {
                return {
                    showOrderAmt: false,
                    showOrderCnt: false,
                    showVisitCnt: false,
                    showBringCnt: false
                };
            },
            props: {
                item: {
                    type: Object,
                    default: () => ({})
                },
                curUserNo: {
                    type: String,
                    default: ''
                },
                index: {
                    type: Number,
                    default: 0
                },
                sortType: {
                    type: Number
                }
            },
            methods: {
                handleItemClick(e) {
                    var t = e.currentTarget.dataset.item || {};
                    this.$emit('handleItemClick', {
                        detail: {
                            item: t,
                            index: this.index
                        }
                    });
                },
                gotoChat(t) {
                    var r = t.currentTarget.dataset.item || {};
                    (0, e.Y)({
                        toUserNo: r.userNo
                    });
                }
            },
            created: function () {},
            watch: {
                sortType: {
                    handler: function (e) {
                        if (e) {
                            this.setData({
                                showOrderAmt: e === t.S.TOTAL_SPENDING.key,
                                showOrderCnt: e === t.S.FOLLOW_UP.key,
                                showVisitCnt: e === t.S.VIEWS.key,
                                showBringCnt: e === t.S.BRING_PEOPLE.key
                            });
                        }
                    },

                    immediate: true
                }
            }
        };
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToB/a/m/a.js'
    }
);
require('./packageToB/a/m/a.js');
