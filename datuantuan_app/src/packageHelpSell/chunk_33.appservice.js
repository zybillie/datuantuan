$gwx19_XC_27 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx19_XC_27 || [];
        function gz$gwx19_XC_27_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_27_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_27_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_27_1 = [];
            (function (z) {})(__WXML_GLOBAL__.ops_cached.$gwx19_XC_27_1);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_27_1;
        }
        function gz$gwx19_XC_27_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx19_XC_27_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx19_XC_27_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx19_XC_27_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '管理分组']);
                Z([3, 'handleListSort']);
                Z([
                    a,
                    [3, 'eo7 '],
                    [
                        [2, '?:'],
                        [[7], [3, 'draging']],
                        [1, 'draging'],
                        [1, '']
                    ]
                ]);
                Z([3, 'draging']);
                Z([
                    [2, '!'],
                    [[7], [3, 'draging']]
                ]);
                Z([3, 'wx/e398']);
                Z([3, 'dk8']);
                Z([1, false]);
                Z([[6], [[7], [3, 'list']], [3, 'length']]);
                Z([3, 'handleModify']);
                Z([3, 'handleListChange']);
                Z([3, '1']);
                Z([[7], [3, 'draging']]);
                Z([3, '0']);
                Z([3, '96']);
                Z(z[14]);
                Z([[7], [3, 'list']]);
                Z([3, '暂无分组']);
                Z([3, 'search']);
                Z([3, '138']);
                Z(z[5]);
                Z([3, 'cy5']);
                Z([3, 'handleToRecycle']);
                Z([3, 'eo9']);
                Z([3, 'wx/420d']);
                Z([3, 'eo_']);
                Z(z[8]);
            })(__WXML_GLOBAL__.ops_cached.$gwx19_XC_27_2);
            return __WXML_GLOBAL__.ops_cached.$gwx19_XC_27_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx19_XC_27 = z;
        __WXML_GLOBAL__.ops_init.$gwx19_XC_27 = true;
        var x = ['./packageHelpSell/pages/groupingManager/a/a.wxml', './packageHelpSell/pages/groupingManager/groupingManager.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx19_XC_27_1();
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
            var z = gz$gwx19_XC_27_2();
            var oP4 = _n('r');
            _rz(z, oP4, 'style', 0, e, s, gg);
            var tS4 = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oP4, tS4);
            var eT4 = _mz(z, 'v', ['bindtap', 2, 'class', 1, 'data-path', 2], [], e, s, gg);
            var bU4 = _v();
            _(eT4, bU4);
            if (_oz(z, 5, e, s, gg)) {
                bU4.wxVkey = 1;
                var oV4 = _mz(z, 'a', ['src', 6, 'vClass', 1, 'webp', 2], [], e, s, gg);
                _(bU4, oV4);
            }
            bU4.wxXCkey = 1;
            bU4.wxXCkey = 3;
            _(oP4, eT4);
            var lQ4 = _v();
            _(oP4, lQ4);
            if (_oz(z, 9, e, s, gg)) {
                lQ4.wxVkey = 1;
                var xW4 = _mz(
                    z,
                    'n1',
                    ['bind:handleModify', 10, 'bind:onListChange', 1, 'countOneLine', 2, 'enableDrag', 3, 'grap', 4, 'itemHeight', 5, 'itemWidth', 6, 'list', 7],
                    [],
                    e,
                    s,
                    gg
                );
                _(lQ4, xW4);
            } else {
                lQ4.wxVkey = 2;
                var oX4 = _mz(z, 'bw', ['hintText', 18, 'type', 1], [], e, s, gg);
                _(lQ4, oX4);
            }
            var fY4 = _n('t');
            _rz(z, fY4, 'deltaHeight', 20, e, s, gg);
            _(oP4, fY4);
            var aR4 = _v();
            _(oP4, aR4);
            if (_oz(z, 21, e, s, gg)) {
                aR4.wxVkey = 1;
                var cZ4 = _n('v');
                _rz(z, cZ4, 'class', 22, e, s, gg);
                var h14 = _mz(z, 'v', ['bindtap', 23, 'class', 1], [], e, s, gg);
                var o24 = _mz(z, 'a', ['src', 25, 'vClass', 1, 'webp', 2], [], e, s, gg);
                _(h14, o24);
                _(cZ4, h14);
                var c34 = _n('t');
                _(cZ4, c34);
                _(aR4, cZ4);
            }
            lQ4.wxXCkey = 1;
            lQ4.wxXCkey = 3;
            lQ4.wxXCkey = 3;
            aR4.wxXCkey = 1;
            aR4.wxXCkey = 3;
            _(r, oP4);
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
                g = '$gwx19_XC_27';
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
    $gwx19_XC_27();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/groupingManager/a/a.wxml'] = [$gwx19_XC_27, './packageHelpSell/pages/groupingManager/a/a.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/groupingManager/a/a.wxml'] = $gwx19_XC_27('./packageHelpSell/pages/groupingManager/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageHelpSell/pages/groupingManager/groupingManager.wxml'] = [$gwx19_XC_27, './packageHelpSell/pages/groupingManager/groupingManager.wxml'];
} else {
    __wxAppCode__['packageHelpSell/pages/groupingManager/groupingManager.wxml'] = $gwx19_XC_27('./packageHelpSell/pages/groupingManager/groupingManager.wxml');
}
__wxRoute = 'packageHelpSell/pages/groupingManager/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/groupingManager/a/a.js';
define(
    'packageHelpSell/pages/groupingManager/a/a.js',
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

        var r = require('../../../../c');
        var e = require('../../../$/q');
        require('../../../../n/bh/a');
        (0, r.p)({
            b: [e.m],
            p: {},
            d: {},
            m: {
                handleModify(e) {
                    var { index: i } = (0, r.g)(e);
                    var { sortList: t } = this;
                    this.t('handleModify', {
                        groupInfo: t[i]
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/groupingManager/a/a.js'
    }
);
require('./packageHelpSell/pages/groupingManager/a/a.js');
__wxRoute = 'packageHelpSell/pages/groupingManager/groupingManager';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageHelpSell/pages/groupingManager/groupingManager.js';
define(
    'packageHelpSell/pages/groupingManager/groupingManager.js',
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

        var e = require('../../../@babel/runtime/w');
        var a = require('../../../c');
        var r = require('../../$/a5');
        var t = require('../../c');
        (0, r.p)({
            mixins: [a.gl],
            pageProperties: t.G,
            data: {
                list: [],
                draging: false
            },
            preRandIdList: [],
            onLoad() {
                this.queryTab();
            },
            onShow() {
                if (this.$hasShow) {
                    this.queryTab();
                }
            },
            queryTab() {
                this.$baseRequest(e({}, t.x)).then((a) => {
                    var {
                        result: { recOwnerGroupInfos: r }
                    } = a;
                    this.setData({
                        list: (r || []).map((a) =>
                            e(
                                e({}, a),
                                {},
                                {
                                    name: a.groupName,
                                    key: '' + a.groupId
                                }
                            )
                        )
                    });
                    this.preRandIdList = (r || []).map((e) => e.rankId);
                });
            },
            handleListChange(e) {
                var { list: r } = (0, a.g)(e);
                this.setData({
                    list: r
                });
            },
            handleAdd() {
                (0, a.O)({
                    url: a.L.helpSellerBatchRec,
                    params: {
                        is_from_circle: 1
                    }
                });
            },
            handleListSort: (0, a._)(function (e) {
                var that = this;
                return (0, a.D)(function () {
                    if (that.draging) {
                        that.$showLoading();
                        return (0, a.f)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt_gateway/rec_owner_group/manage_group',
                                    $c: true,
                                    $s: true,
                                    data: {
                                        recGroupManageVolist: that.list
                                            .map((e, a) => ({
                                                groupId: e.groupId,
                                                rankId: that.preRandIdList[a]
                                            }))
                                            .reverse()
                                    }
                                })
                                .then(() => {
                                    that.setDataBooleanChange(e);
                                })
                                .catch(a.e),
                            function () {
                                that.$hideLoading();
                            }
                        );
                    }
                    that.setDataBooleanChange(e);
                });
            }),
            handleToRecycle() {
                (0, a.O)({
                    url: a.L.supplyGroupRecycleList
                });
            },
            handleModify(e) {
                var { groupInfo: r } = (0, a.g)(e);
                this.$eventChannel.cancel(282);
                this.$eventChannel.emitPromise(282, r);
                (0, a.O)({
                    url: a.L.helpSellerBatchRecGroup,
                    params: {
                        is_from_circle: 1
                    }
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageHelpSell/pages/groupingManager/groupingManager.js'
    }
);
require('./packageHelpSell/pages/groupingManager/groupingManager.js');
