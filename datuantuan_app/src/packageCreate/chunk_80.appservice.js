$gwx10_XC_79 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx10_XC_79 || [];
        function gz$gwx10_XC_79_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx10_XC_79_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx10_XC_79_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx10_XC_79_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '设置适用门店']);
                Z([[7], [3, 'showEmpty']]);
                Z([3, '没有可用门店']);
                Z([3, 'handleAdd']);
                Z([3, 'edn']);
                Z([3, '新增门店']);
                Z([3, 'bk6']);
                Z([3, '138']);
                Z([3, '_wxModal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx10_XC_79_1);
            return __WXML_GLOBAL__.ops_cached.$gwx10_XC_79_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx10_XC_79 = z;
        __WXML_GLOBAL__.ops_init.$gwx10_XC_79 = true;
        var x = ['./packageCreate/pages/storeListToB/storeListToB.wxml', '../../$/s.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx10_XC_79_1();
            var c4QC = _n('r');
            _rz(z, c4QC, 'style', 0, e, s, gg);
            var h5QC = e_[x[0]].j;
            var c7QC = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(c4QC, c7QC);
            var o6QC = _v();
            _(c4QC, o6QC);
            if (_oz(z, 2, e, s, gg)) {
                o6QC.wxVkey = 1;
                var o8QC = _n('bw');
                _rz(z, o8QC, 'hintText', 3, e, s, gg);
                var l9QC = _mz(z, 'b9', ['bind:tap', 4, 'exClsButtonClass', 1, 'text', 2], [], e, s, gg);
                _(o8QC, l9QC);
                _(o6QC, o8QC);
            } else {
                o6QC.wxVkey = 2;
                var a0QC = _n('t');
                _rz(z, a0QC, 'deltaHeight', 8, e, s, gg);
                _(o6QC, a0QC);
                var tARC = _n('t');
                _(o6QC, tARC);
            }
            _ic(x[1], e_, x[0], e, s, c4QC, gg);
            var eBRC = _n('an');
            _rz(z, eBRC, 'id', 9, e, s, gg);
            _(c4QC, eBRC);
            o6QC.wxXCkey = 1;
            o6QC.wxXCkey = 3;
            o6QC.wxXCkey = 3;
            h5QC.pop();
            _(r, c4QC);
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
                g = '$gwx10_XC_79';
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
    $gwx10_XC_79();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageCreate/pages/storeListToB/storeListToB.wxml'] = [$gwx10_XC_79, './packageCreate/pages/storeListToB/storeListToB.wxml'];
} else {
    __wxAppCode__['packageCreate/pages/storeListToB/storeListToB.wxml'] = $gwx10_XC_79('./packageCreate/pages/storeListToB/storeListToB.wxml');
}
__wxRoute = 'packageCreate/pages/storeListToB/storeListToB';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageCreate/pages/storeListToB/storeListToB.js';
define(
    'packageCreate/pages/storeListToB/storeListToB.js',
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
        require('../../../n/bh/a');
        var i = require('../../$/a5');
        var a = require('../../c');
        var s = require('../../$/f');
        (0, i.p)({
            mixins: [s.a],
            pageProperties: a.dX,
            data: {
                isInit: false,
                storeList: [],
                showEmpty: false
            },
            onLoad() {
                this.$eventChannel.on(26, (e) => {
                    var { storeList: t } = e;
                    this.setData({
                        storeList: t,
                        showEmpty: !t.length
                    });
                });
            },
            onUnload() {
                this.saveStoreList();
            },
            saveStoreList() {
                var { storeList: e } = this;
                this.$eventChannel.emitPromise(27, {
                    storeList: e
                });
            },
            handleOperateChange(i) {
                var {
                    value: a,
                    option: { editIndex: s }
                } = (0, t.g)(i);
                var { storeList: n } = this;
                var r = n[s];
                if ('del' === a) {
                    this.$showModal({
                        title: '是否确认删除？',
                        cancelText: '确认',
                        confirmText: '再想想'
                    }).then((e) => {
                        if (e.cancel) {
                            n.splice(s, 1);
                            this.setData({
                                storeList: n
                            });
                        }
                    });
                } else {
                    if ('modify' === a) {
                        this.$eventChannel.emitPromise(28, {
                            info: r
                        });
                        this.$eventChannel.cancel(29);
                        this.$eventChannel.onceOnShow(29, (t) => {
                            var { info: i } = t;
                            this.setData(e({}, 'storeList[' + s + ']', i));
                        });
                        (0, t.O)({
                            url: t.L.addStore
                        });
                    }
                }
            },
            handleAdd() {
                this.$eventChannel.cancel(28);
                this.$eventChannel.cancel(29);
                this.$eventChannel.onceOnShow(29, (t) => {
                    var { info: i } = t;
                    this.setData(e(e({}, 'storeList[' + this.storeList.length + ']', i), 'showEmpty', false));
                });
                (0, t.O)({
                    url: t.L.addStore,
                    params: {
                        is_create_new: 1
                    }
                });
            },
            handleEdit(e) {
                var { idx: i } = (0, t.g)(e);
                this.handleShowOperatePanel({
                    options: [
                        {
                            key: 'del',
                            title: '删除',
                            editIndex: i
                        },
                        {
                            key: 'modify',
                            title: '修改',
                            editIndex: i
                        }
                    ]
                });
            },
            handleConfirm() {
                this.saveStoreList();
                (0, t.dy)();
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageCreate/pages/storeListToB/storeListToB.js'
    }
);
require('./packageCreate/pages/storeListToB/storeListToB.js');
