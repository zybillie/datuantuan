$gwx19_XC_72 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_72 || [];
        function gz$gwx19_XC_72_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_72_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_72_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_72_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '不参与龙虎榜的团']);
                Z([[6], [[7], [3, 'feedsList']], [3, 'length']]);
                Z([[7], [3, 'feedsList']]);
                Z([3, 'index']);
                Z([3, 'handleShare']);
                Z([3, 'updateFeedsItem']);
                Z([[7], [3, 'canCreateModifyGroup']]);
                Z([[7], [3, 'index']]);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isLoading']]
                ]);
                Z([3, '暂无数据']);
                Z([3, 'hideShare']);
                Z([[7], [3, 'shareInfo']]);
                Z([[7], [3, 'shareTrackingInfo']]);
                Z([[7], [3, 'showShare']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_72_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_72_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_72 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_72 = true;
        var x = ['./packageHelpSell/pages/noParticipateLhb/noParticipateLhb.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_72_1();
            var bE5B = _n('r');
            _rz(z, bE5B, 'style', 0, e, s, gg);
            var xG5B = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(bE5B, xG5B);
            var oF5B = _v();
            _(bE5B, oF5B);
            if (_oz(z, 2, e, s, gg)) {
                oF5B.wxVkey = 1;
                var oH5B = _v();
                _(oF5B, oH5B);
                var fI5B = function (hK5B, cJ5B, oL5B, gg) {
                    var oN5B = _mz(z, 'cn', ['bind:handleShare', 5, 'bind:updateFeedsItem', 1, 'canCreateModifyGroup', 2, 'index', 3, 'item', 4], [], hK5B, cJ5B, gg);
                    _(oL5B, oN5B);
                    return oL5B;
                };
                oH5B.wxXCkey = 4;
                _2z(z, 3, fI5B, e, s, gg, oH5B, 'item', 'index', 'index');
                var lO5B = _n('t');
                _(oF5B, lO5B);
            } else if (_oz(z, 10, e, s, gg)) {
                oF5B.wxVkey = 2;
                var aP5B = _n('bw');
                _rz(z, aP5B, 'hintText', 11, e, s, gg);
                _(oF5B, aP5B);
            }
            var tQ5B = _mz(z, 'eu', ['bind:close', 12, 'shareInfo', 1, 'shareTrackingInfo', 2, 'show', 3], [], e, s, gg);
            _(bE5B, tQ5B);
            oF5B.wxXCkey = 1;
            oF5B.wxXCkey = 3;
            oF5B.wxXCkey = 3;
            _(r, bE5B);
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
                g = '$gwx19_XC_72';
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
    $gwx19_XC_72();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/noParticipateLhb/noParticipateLhb.wxml'] = [$gwx19_XC_72, './packageHelpSell/pages/noParticipateLhb/noParticipateLhb.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/noParticipateLhb/noParticipateLhb.wxml'] = $gwx19_XC_72('./packageHelpSell/pages/noParticipateLhb/noParticipateLhb.wxml');
}
__wxRoute = 'packageHelpSell/pages/noParticipateLhb/noParticipateLhb';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/noParticipateLhb/noParticipateLhb.js';
define(
    'packageHelpSell/pages/noParticipateLhb/noParticipateLhb.js',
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
        var t = require('../../../@babel/runtime/w');
        var a = require('../../../c');
        var i = require('../../$/a5');
        var s = require('../../c');
        var r = require('../../$/bj');
        (0, i.p)({
            pageProperties: s.bu,
            mixins: [a.gy, r.h],
            data: {
                feedsList: [],
                isLoading: true,
                CURRENT_HELP_SELL_STATUS: a.cn,
                shareTrackingInfo: {}
            },
            onLoad() {
                this.$eventChannel.once(249, (e) => {
                    var { selectList: t } = e;
                    this.queryActNoFeeds(t);
                });
            },
            queryActNoFeeds: (0, a._)(function (e) {
                var that = this;
                that.setData({
                    isLoading: true
                });
                return (0, a.f)(
                    that
                        .$baseRequest(
                            t(
                                t({}, s.bv),
                                {},
                                {
                                    data: {
                                        activity_no_list: e
                                    }
                                }
                            )
                        )
                        .catch(() => {
                            that.setData({
                                isLoading: false
                            });
                        }),
                    function (e) {
                        if (e && e.result) {
                            var { activityFeeds: t = [] } = e.result;
                            var s = t.map((e) => (0, a.dO)(e));
                            that.setData({
                                feedsList: s,
                                isLoading: false
                            });
                        }
                    }
                );
            }),
            updateFeedsItem: (0, a._)(function (i) {
                var that = this;
                var { activityNo: r } = (0, a.g)(i);
                that.$baseRequest(
                    t(
                        t({}, a.hS),
                        {},
                        {
                            data: {
                                activityNo: r
                            }
                        }
                    )
                )
                    .then((t) => {
                        var { helpSellStatus: i } = t.result || {};
                        var { feedsList: n } = that;
                        var c = n.findIndex((e) => e.activityNo === r);
                        if (c >= 0) {
                            var u = n[c];
                            var { canCopyHelpSell: l, helpSellCopyActivity: o = {} } = u || {};
                            o.status = i;
                            u.helpSellCopyActivity = o;
                            u.canCopyHelpSell = l && i === a.cn.CAN_SELL;
                            that.setData(e({}, 'feedsList[' + c + ']', u));
                        }
                    })
                    .catch(a.e);
                return (0, a.f)();
            })
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/noParticipateLhb/noParticipateLhb.js'
    }
);
require('./packageHelpSell/pages/noParticipateLhb/noParticipateLhb.js');
