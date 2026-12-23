$gwx3_XC_13 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_13 || [];
        function gz$gwx3_XC_13_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'cancel']);
                Z([3, 'onChooseChange']);
                Z([[7], [3, 'showOperateBefore']]);
                Z([[7], [3, 'operationList']]);
                Z([[7], [3, 'show']]);
                Z(z[2]);
                Z([3, 'onGotoSupplyTap']);
                Z([3, 'a_7']);
                Z([3, 'before']);
                Z([[6], [[7], [3, 'supplyInfo']], [3, 'supplyAvatar']]);
                Z([3, 'a_9']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_13_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_13 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_13 = true;
        var x = ['./mainAsy/a/b7.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_13_1();
            var eBF = _mz(z, 'd2', ['bind:cancel', 0, 'bind:chooseChange', 1, 'haveBefore', 1, 'options', 2, 'show', 3], [], e, s, gg);
            var bCF = _v();
            _(eBF, bCF);
            if (_oz(z, 5, e, s, gg)) {
                bCF.wxVkey = 1;
                var oDF = _mz(z, 'v', ['bind:tap', 6, 'class', 1, 'slot', 2], [], e, s, gg);
                var xEF = _mz(z, 'a', ['src', 9, 'vClass', 1], [], e, s, gg);
                _(oDF, xEF);
                _(bCF, oDF);
            }
            bCF.wxXCkey = 1;
            bCF.wxXCkey = 3;
            _(r, eBF);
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
                g = '$gwx3_XC_13';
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
    $gwx3_XC_13();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/b7.wxml'] = [$gwx3_XC_13, './mainAsy/a/b7.wxml'];
} else {
    __wxAppCode__['mainAsy/a/b7.wxml'] = $gwx3_XC_13('./mainAsy/a/b7.wxml');
}
__wxRoute = 'mainAsy/a/b7';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/b7.js';
define(
    'mainAsy/a/b7.js',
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

        var s = require('../../@babel/runtime/w');
        var e = require('../../c');
        var t = {
            url: '/api/ktt_gateway/business/activity/base_info',
            $c: true,
            $s: true,
            $e: true
        };
        (0, e.p)({
            b: [],
            componentId: e.al.orderOperationPanel,
            p: {
                item: [3, {}],
                operationList: [4, []]
            },
            d: {
                show: false,
                supplyInfo: {},
                showOperateBefore: false
            },
            attached() {
                var { item: a } = this;
                if (a.isCopyHelpSellOrder && a.displayType !== e.bG.localLifeServer && (0, e.dr)('jump_supply_act_in_act', false)) {
                    this.$baseRequest(
                        s(
                            s({}, t),
                            {},
                            {
                                data: {
                                    activityNo: a.activityNo
                                }
                            }
                        )
                    )
                        .then((s) => {
                            var e = s && s.result;
                            if (null == e ? void 0 : e.visitUidSupplyUserNo) {
                                this.s({
                                    showOperateBefore: true,
                                    supplyInfo: {
                                        supplyUserNo: e.visitUidSupplyUserNo,
                                        supplyUserName: e.visitUidSupplyNickName,
                                        supplyAvatar: e.visitUidSupplyAvatar
                                    }
                                });
                            }
                            this.show();
                        })
                        .catch(() => {
                            this.show();
                        });
                } else {
                    this.show();
                }
            },
            m: {
                cancel() {
                    this.t('cancel');
                },
                show() {
                    this.s({
                        show: true
                    });
                },
                onGotoSupplyTap() {
                    var { supplyInfo: s } = this;
                    (0, e.O)({
                        url: e.L.captain,
                        params: {
                            user_no: s.supplyUserNo
                        }
                    });
                    this.cancel();
                },
                onChooseChange(s) {
                    var t = (0, e.g)(s);
                    this.t('choose', t);
                    this.cancel();
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/b7.js'
    }
);
require('./mainAsy/a/b7.js');
