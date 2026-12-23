$gwx15_XC_27 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_27 || [];
        function gz$gwx15_XC_27_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_27_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_27_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_27_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_27_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_27_1;
        }
        function gz$gwx15_XC_27_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_27_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_27_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_27_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, 'fli']);
                Z([3, '编辑快捷回复']);
                Z([3, 'flj']);
                Z([a, [3, 'height: calc(100vh - '], [[6], [[7], [3, 'kttHeader']], [3, 'navBarHeightRpx']], [3, 'rpx)']]);
                Z([[7], [3, 'quickReplyGroupVolist']]);
                Z([3, '*this']);
                Z([[6], [[7], [3, 'item']], [3, 'groupId']]);
                Z([3, 'editMsgAction']);
                Z([3, 'a1a']);
                Z([3, 'wx/f2cb.png']);
                Z([3, 'co1']);
                Z([[7], [3, 'editGroupShow']]);
                Z([3, 'closeEditGroupAction']);
                Z(z[13]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_27_2);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_27_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_27 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_27 = true;
        var x = ['./packageOther/pages/editReplyMsg/a/a.wxml', './packageOther/pages/editReplyMsg/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_27_1();
            var x9Y = _n('c');
            _rz(z, x9Y, 'bind:close', 0, e, s, gg);
            _(r, x9Y);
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
            var z = gz$gwx15_XC_27_2();
            var fAZ = _n('r');
            _rz(z, fAZ, 'style', 0, e, s, gg);
            var hCZ = _n('v');
            _rz(z, hCZ, 'class', 1, e, s, gg);
            var oDZ = _mz(z, 'el', ['usePlace', -1, 'title', 2], [], e, s, gg);
            _(hCZ, oDZ);
            var cEZ = _mz(z, 'v', ['class', 3, 'style', 1], [], e, s, gg);
            var oFZ = _v();
            _(cEZ, oFZ);
            var lGZ = function (tIZ, aHZ, eJZ, gg) {
                var oLZ = _v();
                _(eJZ, oLZ);
                if (_oz(z, 7, tIZ, aHZ, gg)) {
                    oLZ.wxVkey = 1;
                }
                oLZ.wxXCkey = 1;
                return eJZ;
            };
            oFZ.wxXCkey = 2;
            _2z(z, 5, lGZ, e, s, gg, oFZ, 'item', 'index', '*this');
            var xMZ = _mz(z, 'v', ['bind:tap', 8, 'class', 1], [], e, s, gg);
            var oNZ = _mz(z, 'a', ['src', 10, 'vClass', 1], [], e, s, gg);
            _(xMZ, oNZ);
            _(cEZ, xMZ);
            _(hCZ, cEZ);
            _(fAZ, hCZ);
            var cBZ = _v();
            _(fAZ, cBZ);
            if (_oz(z, 12, e, s, gg)) {
                cBZ.wxVkey = 1;
                var fOZ = _mz(z, 'j_', ['bind:close', 13, 'bind:tap', 1], [], e, s, gg);
                _(cBZ, fOZ);
            }
            cBZ.wxXCkey = 1;
            cBZ.wxXCkey = 3;
            _(r, fAZ);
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
                g = '$gwx15_XC_27';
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
    $gwx15_XC_27();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/editReplyMsg/a/a.wxml'] = [$gwx15_XC_27, './packageOther/pages/editReplyMsg/a/a.wxml'];
} else {
    __wxAppCode__['packageOther/pages/editReplyMsg/a/a.wxml'] = $gwx15_XC_27('./packageOther/pages/editReplyMsg/a/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/editReplyMsg/index.wxml'] = [$gwx15_XC_27, './packageOther/pages/editReplyMsg/index.wxml'];
} else {
    __wxAppCode__['packageOther/pages/editReplyMsg/index.wxml'] = $gwx15_XC_27('./packageOther/pages/editReplyMsg/index.wxml');
}
__wxRoute = 'packageOther/pages/editReplyMsg/a/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/editReplyMsg/a/a.js';
define(
    'packageOther/pages/editReplyMsg/a/a.js',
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

        var e = require('../../../../c');
        (0, e.p)({
            p: {
                isModify: Boolean,
                remark: [0, '']
            },
            m: {
                close() {
                    this.t('close');
                },
                changeValue(t) {
                    var a = t.detail.value;
                    this.s({
                        remark: t.detail.value
                    });
                    if (a.length >= 50) {
                        (0, e.h)({
                            title: '备注最多可输入50个字',
                            icon: 'none'
                        });
                    }
                },
                submit: (0, e.t)(function () {
                    this.t('submit', {
                        remark: this.remark
                    });
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageOther/pages/editReplyMsg/a/a.js'
    }
);
require('./packageOther/pages/editReplyMsg/a/a.js');
__wxRoute = 'packageOther/pages/editReplyMsg/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/editReplyMsg/index.js';
define(
    'packageOther/pages/editReplyMsg/index.js',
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
        var r = require('../../../c');
        var t = require('../../$/a5');
        require('../../../n/bh/a');
        var i = require('../../c');
        (0, t.p)({
            pageProperties: i.aA,
            mixins: [r.gf],
            data: {
                selectedGroup: {},
                quickReplyGroupVolist: []
            },
            onShow() {
                this.reqQuickReply();
            },
            onLoad() {},
            addNewMsg() {},
            jumpToEditGroup() {
                (0, r.O)({
                    url: r.L.editGroup,
                    params: {}
                });
            },
            reqQuickReply: (0, r._)(function () {
                var that = this;
                return (0, r.G)(
                    (0, r.o)(function () {
                        return (0, r.f)(
                            (0, r.b)(
                                e(
                                    e({}, i.a2),
                                    {},
                                    {
                                        data: {}
                                    }
                                )
                            ),
                            function (e) {
                                if ((e = (0, r.k)(e || {}, 'result.quickReplyGroupVolist')) && e.length > 1) {
                                    that.setData({
                                        quickReplyGroupVolist: e
                                    });
                                    var { selectedGroup: i = {} } = that;
                                    if (i.groupId) {
                                        var u = e.find((e) => e.groupId === i.groupId);
                                        that.setData({
                                            selectedGroup: u
                                        });
                                    } else {
                                        that.setData({
                                            selectedGroup: e[1]
                                        });
                                    }
                                }
                            }
                        );
                    }, r.q)
                );
            }),
            selectGroupAction(e) {
                var { item: t } = (0, r.g)(e);
                this.setData({
                    selectedGroup: t
                });
            },
            editMsgAction(e) {
                var { item: t = {} } = (0, r.g)(e);
                var { selectedGroup: i } = this;
                if (i) {
                    (0, r.O)({
                        url: r.L.replyDetailPage,
                        params: {
                            currentMsg: JSON.stringify(t),
                            currentGroup: JSON.stringify(i)
                        }
                    });
                }
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/editReplyMsg/index.js'
    }
);
require('./packageOther/pages/editReplyMsg/index.js');
