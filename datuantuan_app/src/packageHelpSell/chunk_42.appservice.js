$gwx19_XC_37 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_37 || [];
        function gz$gwx19_XC_37_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_37_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_37_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_37_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '帮卖记录']);
                Z([3, 'help-activity-page']);
                Z([
                    [2, '!'],
                    [[7], [3, 'emptyVisible']]
                ]);
                Z([3, 'firstPageLoaded']);
                Z([3, 'handleShare']);
                Z([3, 'toggleEmpty']);
                Z([[7], [3, 'currentTab']]);
                Z([[7], [3, 'queryParams']]);
                Z([[7], [3, 'emptyVisible']]);
                Z([3, '您暂时还没有已帮卖的团']);
                Z([3, 'search']);
                Z([3, 'hideShare']);
                Z([[7], [3, 'shareInfo']]);
                Z([[7], [3, 'shareTrackingInfo']]);
                Z([[7], [3, 'showShare']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_37_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_37_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_37 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_37 = true;
        var x = ['./packageHelpSell/pages/helpSellRecords/helpSellRecords.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_37_1();
            var xMDB = _n('r');
            _rz(z, xMDB, 'style', 0, e, s, gg);
            var fODB = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(xMDB, fODB);
            var cPDB = _n('v');
            _rz(z, cPDB, 'class', 2, e, s, gg);
            var hQDB = _v();
            _(cPDB, hQDB);
            if (_oz(z, 3, e, s, gg)) {
                hQDB.wxVkey = 1;
            }
            var oRDB = _mz(z, 'hy', ['bind:firstPageLoaded', 4, 'bind:handleShare', 1, 'bind:toggleEmpty', 2, 'currentTab', 3, 'queryParams', 4], [], e, s, gg);
            _(cPDB, oRDB);
            hQDB.wxXCkey = 1;
            _(xMDB, cPDB);
            var oNDB = _v();
            _(xMDB, oNDB);
            if (_oz(z, 9, e, s, gg)) {
                oNDB.wxVkey = 1;
                var cSDB = _mz(z, 'bw', ['hintText', 10, 'type', 1], [], e, s, gg);
                _(oNDB, cSDB);
            }
            var oTDB = _mz(z, 'eu', ['bind:close', 12, 'shareInfo', 1, 'shareTrackingInfo', 2, 'show', 3], [], e, s, gg);
            _(xMDB, oTDB);
            oNDB.wxXCkey = 1;
            oNDB.wxXCkey = 3;
            _(r, xMDB);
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
                g = '$gwx19_XC_37';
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
    $gwx19_XC_37();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/helpSellRecords/helpSellRecords.wxml'] = [$gwx19_XC_37, './packageHelpSell/pages/helpSellRecords/helpSellRecords.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/helpSellRecords/helpSellRecords.wxml'] = $gwx19_XC_37('./packageHelpSell/pages/helpSellRecords/helpSellRecords.wxml');
}
__wxRoute = 'packageHelpSell/pages/helpSellRecords/helpSellRecords';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/helpSellRecords/helpSellRecords.js';
define(
    'packageHelpSell/pages/helpSellRecords/helpSellRecords.js',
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

        var e = require('../../$/a5');
        var a = require('../../../c');
        require('../../../n/bh/a');
        var r = require('../../c');
        var t = require('../../$/bj');
        (0, e.p)({
            pageProperties: r.a7,
            mixins: [t.h],
            data: {
                currentTab: r.F.alreadyTab,
                shareTrackingInfo: {
                    poster: 4376104,
                    share: 4376105
                },
                emptyVisible: false
            },
            onLoad() {
                (0, a.g2)();
            },
            onPullDownRefresh() {
                this.reloadData();
                this.pullDownRefresh = true;
            },
            emptyFunction() {},
            firstPageLoaded() {
                if (this.pullDownRefresh) {
                    a.w.stopPullDownRefresh();
                    this.pullDownRefresh = false;
                }
            },
            reloadData() {
                var { searchValue: e, sortType: a } = this;
                this.setData({
                    queryParams: {
                        keyword: e,
                        sortType: a
                    }
                });
            },
            toggleEmpty(e) {
                var { visible: r } = (0, a.g)(e);
                this.setData({
                    emptyVisible: r
                });
            },
            navCommentSupply() {
                (0, a.O)({
                    url: a.L.inviteCommentSupply,
                    params: {
                        is_all: 1
                    }
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/helpSellRecords/helpSellRecords.js'
    }
);
require('./packageHelpSell/pages/helpSellRecords/helpSellRecords.js');
