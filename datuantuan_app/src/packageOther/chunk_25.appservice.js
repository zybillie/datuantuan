$gwx15_XC_18 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx15_XC_18 || [];
        function gz$gwx15_XC_18_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_18_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_18_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_18_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'show']]);
                Z([3, '转移优先级']);
                Z([3, 'hwj']);
                Z([3, 'body']);
                Z([[12], [[6], [[7], [3, 'constant']], [3, 'getPriorityType']], [[5], [1, 'list']]]);
                Z([3, 'id']);
                Z([3, 'select']);
                Z([3, 'item']);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'id']],
                    [[7], [3, 'selectId']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_18_1);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_18_1;
        }
        function gz$gwx15_XC_18_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_18_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_18_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_18_2 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([[7], [3, 'show']]);
                Z([3, '转移数量']);
                Z([3, 'hwj']);
                Z([3, 'body']);
                Z([[12], [[6], [[7], [3, 'constant']], [3, 'getTransferSize']], [[5], [1, 'list']]]);
                Z([3, 'num']);
                Z([3, 'select']);
                Z([3, 'item']);
                Z([[7], [3, 'item']]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'item']], [3, 'num']],
                    [[7], [3, 'selectNum']]
                ]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_18_2);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_18_2;
        }
        function gz$gwx15_XC_18_3() {
            if (__WXML_GLOBAL__.ops_cached.$gwx15_XC_18_3) {
                return __WXML_GLOBAL__.ops_cached.$gwx15_XC_18_3;
            }
            __WXML_GLOBAL__.ops_cached.$gwx15_XC_18_3 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '会话转移']);
                Z([3, 'fku']);
                Z([[12], [[6], [[7], [3, 'constant']], [3, 'getChatList']], [[5]]]);
                Z([3, 'index']);
                Z([3, 'handleChange']);
                Z([3, 'des']);
                Z([[7], [3, 'index']]);
                Z([3, 'ale']);
                Z([[6], [[7], [3, 'item']], [3, 'tag']]);
                Z([
                    [2, '==='],
                    [[7], [3, 'transferMode']],
                    [
                        [2, '+'],
                        [[7], [3, 'index']],
                        [1, 1]
                    ]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '==='],
                        [[7], [3, 'transferMode']],
                        [1, 2]
                    ],
                    [
                        [2, '==='],
                        [[7], [3, 'index']],
                        [1, 1]
                    ]
                ]);
                Z([1, 32]);
                Z([3, 'onChangeData']);
                Z([[6], [[7], [3, 'pageData']], [3, 'priorityType']]);
                Z([[7], [3, 'priorityTypePanel']]);
                Z(z[13]);
                Z([[7], [3, 'transferSizePanel']]);
                Z([[6], [[7], [3, 'pageData']], [3, 'transferSize']]);
            })(__WXML_GLOBAL__.ops_cached.$gwx15_XC_18_3);
            return __WXML_GLOBAL__.ops_cached.$gwx15_XC_18_3;
        }
        __WXML_GLOBAL__.ops_set.$gwx15_XC_18 = z;
        __WXML_GLOBAL__.ops_init.$gwx15_XC_18 = true;
        var x = ['./packageOther/pages/chatTransfer/b/a.wxml', './packageOther/pages/chatTransfer/c/a.wxml', './packageOther/pages/chatTransfer/index.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_18_1();
            var a4R = _mz(z, 'p', ['slow', -1, 'show', 0, 'title', 1], [], e, s, gg);
            var t5R = _mz(z, 'v', ['class', 2, 'slot', 1], [], e, s, gg);
            var e6R = _v();
            _(t5R, e6R);
            var b7R = function (x9R, o8R, o0R, gg) {
                var cBS = _mz(z, 'v', ['bind:tap', 6, 'class', 1, 'data-item', 2], [], x9R, o8R, gg);
                var hCS = _v();
                _(cBS, hCS);
                if (_oz(z, 9, x9R, o8R, gg)) {
                    hCS.wxVkey = 1;
                }
                hCS.wxXCkey = 1;
                _(o0R, cBS);
                return o0R;
            };
            e6R.wxXCkey = 2;
            _2z(z, 4, b7R, e, s, gg, e6R, 'item', 'index', 'id');
            _(a4R, t5R);
            _(r, a4R);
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
            var z = gz$gwx15_XC_18_2();
            var cES = _mz(z, 'p', ['slow', -1, 'show', 0, 'title', 1], [], e, s, gg);
            var oFS = _mz(z, 'v', ['class', 2, 'slot', 1], [], e, s, gg);
            var lGS = _v();
            _(oFS, lGS);
            var aHS = function (eJS, tIS, bKS, gg) {
                var xMS = _mz(z, 'v', ['bind:tap', 6, 'class', 1, 'data-item', 2], [], eJS, tIS, gg);
                var oNS = _v();
                _(xMS, oNS);
                if (_oz(z, 9, eJS, tIS, gg)) {
                    oNS.wxVkey = 1;
                }
                oNS.wxXCkey = 1;
                _(bKS, xMS);
                return bKS;
            };
            lGS.wxXCkey = 2;
            _2z(z, 4, aHS, e, s, gg, lGS, 'item', 'index', 'num');
            _(cES, oFS);
            _(r, cES);
            return r;
        };
        e_[x[1]] = {
            f: m1,
            j: [],
            i: [],
            ti: [],
            ic: []
        };
        d_[x[2]] = {};
        var m2 = function (e, s, r, gg) {
            var z = gz$gwx15_XC_18_3();
            var cPS = _n('r');
            _rz(z, cPS, 'style', 0, e, s, gg);
            var hQS = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(cPS, hQS);
            var oRS = _n('v');
            _rz(z, oRS, 'class', 2, e, s, gg);
            var cSS = _v();
            _(oRS, cSS);
            var oTS = function (aVS, lUS, tWS, gg) {
                var bYS = _mz(z, 'v', ['bind:tap', 5, 'class', 1, 'data-idx', 2], [], aVS, lUS, gg);
                var x1S = _n('v');
                _rz(z, x1S, 'class', 8, aVS, lUS, gg);
                var o2S = _v();
                _(x1S, o2S);
                if (_oz(z, 9, aVS, lUS, gg)) {
                    o2S.wxVkey = 1;
                }
                var f3S = _v();
                _(x1S, f3S);
                if (_oz(z, 10, aVS, lUS, gg)) {
                    f3S.wxVkey = 1;
                }
                o2S.wxXCkey = 1;
                f3S.wxXCkey = 1;
                _(bYS, x1S);
                var oZS = _v();
                _(bYS, oZS);
                if (_oz(z, 11, aVS, lUS, gg)) {
                    oZS.wxVkey = 1;
                }
                oZS.wxXCkey = 1;
                _(tWS, bYS);
                return tWS;
            };
            cSS.wxXCkey = 2;
            _2z(z, 3, oTS, e, s, gg, cSS, 'item', 'index', 'index');
            var c4S = _n('t');
            _rz(z, c4S, 'default', 12, e, s, gg);
            _(oRS, c4S);
            var h5S = _mz(z, 'qj', ['bind:changeData', 13, 'priorityType', 1, 'show', 2], [], e, s, gg);
            _(oRS, h5S);
            var o6S = _mz(z, 'qk', ['bind:changeData', 16, 'show', 1, 'transferSize', 2], [], e, s, gg);
            _(oRS, o6S);
            _(cPS, oRS);
            _(r, cPS);
            return r;
        };
        e_[x[2]] = {
            f: m2,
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
                g = '$gwx15_XC_18';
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
    $gwx15_XC_18();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/chatTransfer/b/a.wxml'] = [$gwx15_XC_18, './packageOther/pages/chatTransfer/b/a.wxml'];
} else {
    __wxAppCode__['packageOther/pages/chatTransfer/b/a.wxml'] = $gwx15_XC_18('./packageOther/pages/chatTransfer/b/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/chatTransfer/c/a.wxml'] = [$gwx15_XC_18, './packageOther/pages/chatTransfer/c/a.wxml'];
} else {
    __wxAppCode__['packageOther/pages/chatTransfer/c/a.wxml'] = $gwx15_XC_18('./packageOther/pages/chatTransfer/c/a.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageOther/pages/chatTransfer/index.wxml'] = [$gwx15_XC_18, './packageOther/pages/chatTransfer/index.wxml'];
} else {
    __wxAppCode__['packageOther/pages/chatTransfer/index.wxml'] = $gwx15_XC_18('./packageOther/pages/chatTransfer/index.wxml');
}
__wxRoute = 'packageOther/pages/chatTransfer/b/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/chatTransfer/b/a.js';
define(
    'packageOther/pages/chatTransfer/b/a.js',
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

        var t = require('../../../../c');
        (0, t.p)({
            p: {
                show: [2, false],
                priorityType: [
                    1,
                    -1,
                    function (t, e) {
                        this.s({
                            selectId: t
                        });
                    }
                ]
            },
            d: {
                selectId: 1
            },
            m: {
                select(e) {
                    var { selectId: s } = this;
                    var { item: i } = (0, t.g)(e);
                    if (i.id !== s) {
                        this.s({
                            selectId: i.id
                        });
                        this.t('changeData', {
                            dataPath: 'pageData.priorityType',
                            val: i.id
                        });
                    }
                    this.s({
                        show: false
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageOther/pages/chatTransfer/b/a.js'
    }
);
require('./packageOther/pages/chatTransfer/b/a.js');
__wxRoute = 'packageOther/pages/chatTransfer/c/a';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/chatTransfer/c/a.js';
define(
    'packageOther/pages/chatTransfer/c/a.js',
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

        var t = require('../../../../c');
        (0, t.p)({
            p: {
                show: [2, false],
                transferSize: [
                    1,
                    -1,
                    function (t, e) {
                        this.s({
                            selectNum: t
                        });
                    }
                ]
            },
            d: {
                selectNum: 20
            },
            m: {
                select(e) {
                    var { selectNum: s } = this;
                    var { item: a } = (0, t.g)(e);
                    if (a.num !== s) {
                        this.s({
                            selectNum: a.num
                        });
                        this.t('changeData', {
                            dataPath: 'pageData.transferSize',
                            val: a.num
                        });
                    }
                    this.s({
                        show: false
                    });
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageOther/pages/chatTransfer/c/a.js'
    }
);
require('./packageOther/pages/chatTransfer/c/a.js');
__wxRoute = 'packageOther/pages/chatTransfer/index';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageOther/pages/chatTransfer/index.js';
define(
    'packageOther/pages/chatTransfer/index.js',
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
        var a = require('../../../c');
        var r = require('../../$/a5');
        var t = require('../../c');
        (0, r.p)({
            pageProperties: t.ad,
            data: {
                transferMode: 1,
                pageData: {
                    transferSize: 20,
                    priorityType: 1
                },
                priorityTypePanel: false,
                transferSizePanel: false
            },
            onLoad() {
                this.init();
            },
            init() {
                this.initTransferPreference();
            },
            initTransferPreference: function () {
                var that = this;
                return (0, a.A)(t.W, function (a) {
                    var { transferMode: r, transferSize: t, priorityType: i } = a;
                    that.setData({
                        transferMode: r,
                        pageData: {
                            transferSize: 0 === t ? 20 : t,
                            priorityType: 0 === i ? 1 : i
                        }
                    });
                });
            },
            handleChange(e) {
                var { idx: r } = (0, a.g)(e);
                this.setData({
                    transferMode: r + 1
                });
            },
            handleSubmit: (0, a._)(function (e) {
                var {
                    transferMode: r,
                    pageData: { transferSize: i, priorityType: n }
                } = this;
                return (0, a.f)(
                    (0, t.ae)({
                        data: {
                            transfer_mode: r,
                            transfer_size: i,
                            priority_type: n
                        }
                    }).catch((e) => {}),
                    function (e) {
                        if (e) {
                            a.J.cancel(269);
                            a.J.listen(269, (e) => {
                                if (e) {
                                    e();
                                }
                                a.J.cancel(269);
                            });
                            (0, a.dy)();
                        }
                    }
                );
            }),
            autoTransferSetting(r) {
                var { select: t } = (0, a.g)(r);
                var i = t + 'Panel';
                this.setData(e({}, i, true));
            },
            onChangeData(a) {
                var { dataPath: r, val: t } = a.detail;
                this.setData(e({}, r, t));
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageOther/pages/chatTransfer/index.js'
    }
);
require('./packageOther/pages/chatTransfer/index.js');
