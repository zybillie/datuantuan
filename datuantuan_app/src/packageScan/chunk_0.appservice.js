$gwx12_XC_0 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx12_XC_0 || [];
        function gz$gwx12_XC_0_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx12_XC_0_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx12_XC_0_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx12_XC_0_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([
                    [2, '&&'],
                    [[7], [3, 'storeItem']],
                    [
                        [2, '!'],
                        [[7], [3, 'isVerifyView']]
                    ]
                ]);
                Z([3, '7472476']);
                Z([3, 'axh external-class']);
                Z([[6], [[7], [3, 'storeItem']], [3, 'distanceDesc']]);
                Z([[7], [3, 'isVerifyView']]);
                Z([[6], [[7], [3, 'trackingInfo']], [3, 'verifyStoreCard']]);
                Z([3, 'axw external-class']);
                Z([[7], [3, 'storeItem']]);
                Z([3, 'axx']);
                Z([3, 's1']);
                Z([[6], [[7], [3, 'trackingInfo']], [3, 'verifyStoreMoreBtn']]);
                Z(z[10]);
                Z([3, 'ax0']);
                Z(z[3]);
                Z([[7], [3, 'firstLoaded']]);
                Z(z[9]);
                Z([[6], [[7], [3, 'trackingInfo']], [3, 'verifyStoreSelectBtn']]);
                Z(z[16]);
                Z([3, 'ax2']);
            })(__WXML_GLOBAL__.ops_cached.$gwx12_XC_0_1);
            return __WXML_GLOBAL__.ops_cached.$gwx12_XC_0_1;
        }
        function gz$gwx12_XC_0_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx12_XC_0_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx12_XC_0_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx12_XC_0_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([
                    [2, '?:'],
                    [
                        [2, '==='],
                        [[7], [3, 'pageMode']],
                        [[6], [[7], [3, 'PAGE_MODE']], [3, 'CAN_VERIFY']]
                    ],
                    [1, '确认核销信息'],
                    [1, '卡券核销']
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'pageMode']],
                    [[6], [[7], [3, 'PAGE_MODE']], [3, 'LOAD_FAILED']]
                ]);
                Z([3, '页面加载失败，请刷新']);
                Z([3, 'network']);
                Z([
                    [2, '==='],
                    [[7], [3, 'pageMode']],
                    [[6], [[7], [3, 'PAGE_MODE']], [3, 'INVALID_CODE']]
                ]);
                Z([3, 'handleBack']);
                Z([[6], [[7], [3, 'tracking']], [3, 'backBtn']]);
                Z(z[7]);
                Z([3, 'ck4']);
                Z([
                    [2, '==='],
                    [[7], [3, 'pageMode']],
                    [[6], [[7], [3, 'PAGE_MODE']], [3, 'HAS_AFTER_SALE']]
                ]);
                Z(z[6]);
                Z(z[7]);
                Z(z[7]);
                Z(z[9]);
                Z([
                    [2, '==='],
                    [[7], [3, 'pageMode']],
                    [[6], [[7], [3, 'PAGE_MODE']], [3, 'CODE_TIME_OUT']]
                ]);
                Z(z[6]);
                Z(z[7]);
                Z(z[7]);
                Z(z[9]);
                Z([
                    [2, '==='],
                    [[7], [3, 'pageMode']],
                    [[6], [[7], [3, 'PAGE_MODE']], [3, 'VERIFY_SUCCESS']]
                ]);
                Z([3, 'fpt']);
                Z(z[6]);
                Z([[6], [[7], [3, 'tracking']], [3, 'continueBtn']]);
                Z(z[23]);
                Z([3, 'fp3']);
                Z(z[6]);
                Z(z[7]);
                Z(z[7]);
                Z([3, 'ck4 fp4']);
                Z([
                    [2, '==='],
                    [[7], [3, 'pageMode']],
                    [[6], [[7], [3, 'PAGE_MODE']], [3, 'HAS_VERIFY']]
                ]);
                Z(z[6]);
                Z(z[7]);
                Z(z[7]);
                Z(z[9]);
                Z([
                    [2, '==='],
                    [[7], [3, 'pageMode']],
                    [[6], [[7], [3, 'PAGE_MODE']], [3, 'CAN_VERIFY']]
                ]);
                Z([3, 'fp5']);
                Z([[6], [[7], [3, 'tracking']], [3, 'goodsCard']]);
                Z([3, 'r5']);
                Z([[7], [3, 'thumbUrl']]);
                Z([3, 'fp9']);
                Z([3, 'decreaseCount']);
                Z([
                    [2, '||'],
                    [
                        [2, '<='],
                        [[7], [3, 'goodsNumber']],
                        [1, 1]
                    ],
                    [
                        [2, '<='],
                        [[7], [3, 'verifyNumInput']],
                        [1, 1]
                    ]
                ]);
                Z([[6], [[7], [3, 'tracking']], [3, 'decreaseBtn']]);
                Z([
                    a,
                    [3, 'gp aan __'],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [
                                [2, '<='],
                                [[7], [3, 'goodsNumber']],
                                [1, 1]
                            ],
                            [
                                [2, '<='],
                                [[7], [3, 'verifyNumInput']],
                                [1, 1]
                            ]
                        ],
                        [1, 'disabled'],
                        [1, '']
                    ]
                ]);
                Z([3, 'increaseCount']);
                Z([
                    [2, '||'],
                    [
                        [2, '<='],
                        [[7], [3, 'goodsNumber']],
                        [1, 1]
                    ],
                    [
                        [2, '>='],
                        [[7], [3, 'verifyNumInput']],
                        [[7], [3, 'goodsNumber']]
                    ]
                ]);
                Z([[6], [[7], [3, 'tracking']], [3, 'increaseBtn']]);
                Z([
                    a,
                    [3, 'gp aar __'],
                    [
                        [2, '?:'],
                        [
                            [2, '||'],
                            [
                                [2, '<='],
                                [[7], [3, 'goodsNumber']],
                                [1, 1]
                            ],
                            [
                                [2, '>='],
                                [[7], [3, 'verifyNumInput']],
                                [[7], [3, 'goodsNumber']]
                            ]
                        ],
                        [1, 'disabled'],
                        [1, '']
                    ]
                ]);
                Z([[7], [3, 'isLocalLifeServerOrder']]);
                Z([3, 'fp_']);
                Z([[7], [3, 'goodsId']]);
                Z([3, 'store-card']);
                Z([[7], [3, 'tracking']]);
                Z([[7], [3, 'activityNo']]);
                Z(z[50]);
                Z(z[52]);
                Z(z[53]);
                Z([3, 'handleVerify']);
                Z([[6], [[7], [3, 'tracking']], [3, 'confirmBtn']]);
                Z([3, 'fp-']);
            })(__WXML_GLOBAL__.ops_cached.$gwx12_XC_0_2);
            return __WXML_GLOBAL__.ops_cached.$gwx12_XC_0_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx12_XC_0 = z;
        __WXML_GLOBAL__.ops_init.$gwx12_XC_0 = true;
        var x = ['./packageScan/$/eh.wxml', './packageScan/pages/localLifeVerify/localLifeVerify.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx12_XC_0_1();
            var oB = _v();
            _(r, oB);
            if (_oz(z, 0, e, s, gg)) {
                oB.wxVkey = 1;
                var oD = _mz(z, 'e', ['useNew', -1, 'log', 1, 'observerClass', 1], [], e, s, gg);
                var fE = _v();
                _(oD, fE);
                if (_oz(z, 3, e, s, gg)) {
                    fE.wxVkey = 1;
                }
                fE.wxXCkey = 1;
                _(oB, oD);
            }
            var xC = _v();
            _(r, xC);
            if (_oz(z, 4, e, s, gg)) {
                xC.wxVkey = 1;
                var cF = _mz(z, 'e', ['useNew', -1, 'log', 5, 'observerClass', 1], [], e, s, gg);
                var hG = _v();
                _(cF, hG);
                if (_oz(z, 7, e, s, gg)) {
                    hG.wxVkey = 1;
                    var oH = _n('v');
                    _rz(z, oH, 'class', 8, e, s, gg);
                    var oJ = _mz(z, 'e', ['useNew', -1, 'bindtap', 9, 'data-el-sn', 1, 'log', 2, 'observerClass', 3], [], e, s, gg);
                    _(oH, oJ);
                    var cI = _v();
                    _(oH, cI);
                    if (_oz(z, 13, e, s, gg)) {
                        cI.wxVkey = 1;
                    }
                    cI.wxXCkey = 1;
                    _(hG, oH);
                } else if (_oz(z, 14, e, s, gg)) {
                    hG.wxVkey = 2;
                    var lK = _mz(z, 'e', ['useNew', -1, 'bindtap', 15, 'data-el-sn', 1, 'log', 2, 'observerClass', 3], [], e, s, gg);
                    _(hG, lK);
                }
                hG.wxXCkey = 1;
                hG.wxXCkey = 3;
                hG.wxXCkey = 3;
                _(xC, cF);
            }
            oB.wxXCkey = 1;
            oB.wxXCkey = 3;
            xC.wxXCkey = 1;
            xC.wxXCkey = 3;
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
            var z = gz$gwx12_XC_0_2();
            var tM = _n('r');
            _rz(z, tM, 'style', 0, e, s, gg);
            var bO = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(tM, bO);
            var eN = _v();
            _(tM, eN);
            if (_oz(z, 2, e, s, gg)) {
                eN.wxVkey = 1;
                var oP = _mz(z, 'bw', ['hintText', 3, 'type', 1], [], e, s, gg);
                _(eN, oP);
            } else if (_oz(z, 5, e, s, gg)) {
                eN.wxVkey = 2;
                var xQ = _mz(z, 'e', ['useNew', -1, 'bindtap', 6, 'data-el-sn', 1, 'log', 2, 'observerClass', 3], [], e, s, gg);
                _(eN, xQ);
            } else if (_oz(z, 10, e, s, gg)) {
                eN.wxVkey = 3;
                var oR = _mz(z, 'e', ['useNew', -1, 'bindtap', 11, 'data-el-sn', 1, 'log', 2, 'observerClass', 3], [], e, s, gg);
                _(eN, oR);
            } else if (_oz(z, 15, e, s, gg)) {
                eN.wxVkey = 4;
                var fS = _mz(z, 'e', ['useNew', -1, 'bindtap', 16, 'data-el-sn', 1, 'log', 2, 'observerClass', 3], [], e, s, gg);
                _(eN, fS);
            } else if (_oz(z, 20, e, s, gg)) {
                eN.wxVkey = 5;
                var cT = _n('v');
                _rz(z, cT, 'class', 21, e, s, gg);
                var hU = _mz(z, 'e', ['useNew', -1, 'bindtap', 22, 'data-el-sn', 1, 'log', 2, 'observerClass', 3], [], e, s, gg);
                _(cT, hU);
                var oV = _mz(z, 'e', ['useNew', -1, 'bindtap', 26, 'data-el-sn', 1, 'log', 2, 'observerClass', 3], [], e, s, gg);
                _(cT, oV);
                _(eN, cT);
            } else if (_oz(z, 30, e, s, gg)) {
                eN.wxVkey = 6;
                var cW = _mz(z, 'e', ['useNew', -1, 'bindtap', 31, 'data-el-sn', 1, 'log', 2, 'observerClass', 3], [], e, s, gg);
                _(eN, cW);
            } else if (_oz(z, 35, e, s, gg)) {
                eN.wxVkey = 7;
                var oX = _n('v');
                _rz(z, oX, 'class', 36, e, s, gg);
                var aZ = _mz(z, 'e', ['useNew', -1, 'log', 37, 'observerClass', 1], [], e, s, gg);
                var t1 = _n('j');
                _rz(z, t1, 'src', 39, e, s, gg);
                _(aZ, t1);
                var e2 = _n('v');
                _rz(z, e2, 'class', 40, e, s, gg);
                var b3 = _mz(z, 'e', ['useNew', -1, 'bindtap', 41, 'data-disabled', 1, 'log', 2, 'observerClass', 3], [], e, s, gg);
                _(e2, b3);
                var o4 = _mz(z, 'e', ['useNew', -1, 'bindtap', 45, 'data-disabled', 1, 'log', 2, 'observerClass', 3], [], e, s, gg);
                _(e2, o4);
                _(aZ, e2);
                _(oX, aZ);
                var lY = _v();
                _(oX, lY);
                if (_oz(z, 49, e, s, gg)) {
                    lY.wxVkey = 1;
                    var x5 = _mz(z, 'ow', ['isLocalLiving', -1, 'isVerifyView', -1, 'externalClass', 50, 'goodsId', 1, 'id', 2, 'trackingInfo', 3], [], e, s, gg);
                    _(lY, x5);
                } else {
                    lY.wxVkey = 2;
                    var o6 = _mz(z, 'ow', ['isVerifyView', -1, 'activityNo', 54, 'externalClass', 1, 'id', 2, 'trackingInfo', 3], [], e, s, gg);
                    _(lY, o6);
                }
                var f7 = _mz(z, 'e', ['useNew', -1, 'bindtap', 58, 'log', 1, 'observerClass', 2], [], e, s, gg);
                _(oX, f7);
                lY.wxXCkey = 1;
                lY.wxXCkey = 3;
                lY.wxXCkey = 3;
                _(eN, oX);
            }
            eN.wxXCkey = 1;
            eN.wxXCkey = 3;
            eN.wxXCkey = 3;
            eN.wxXCkey = 3;
            eN.wxXCkey = 3;
            eN.wxXCkey = 3;
            eN.wxXCkey = 3;
            eN.wxXCkey = 3;
            _(r, tM);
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
                g = '$gwx12_XC_0';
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
    $gwx12_XC_0();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageScan/$/eh.wxml'] = [$gwx12_XC_0, './packageScan/$/eh.wxml'];
} else {
    __wxAppCode__['packageScan/$/eh.wxml'] = $gwx12_XC_0('./packageScan/$/eh.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageScan/pages/localLifeVerify/localLifeVerify.wxml'] = [$gwx12_XC_0, './packageScan/pages/localLifeVerify/localLifeVerify.wxml'];
} else {
    __wxAppCode__['packageScan/pages/localLifeVerify/localLifeVerify.wxml'] = $gwx12_XC_0('./packageScan/pages/localLifeVerify/localLifeVerify.wxml');
}
__wxRoute = 'packageScan/$/eh';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageScan/$/eh.js';
define(
    'packageScan/$/eh.js',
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

        var t = require('../../c');
        (0, t.p)({
            b: [t.cd],
            externalClasses: ['external-class'],
            lastStoreItem: null,
            p: {
                storeList: [
                    4,
                    [],
                    function (t) {
                        var o;
                        if (t) {
                            var e = t[0];
                            var { storeItem: i, autoLoadData: a } = this;
                            if (i) {
                                if (e.storeNo !== (null === (o = this.lastStoreItem) || void 0 === o ? void 0 : o.storeNo)) {
                                    this.s({
                                        storeItem: e
                                    });
                                    if (a) {
                                        this.tryGetLocation();
                                    }
                                    this.lastStoreItem = e;
                                }
                            } else {
                                this.s({
                                    storeItem: e
                                });
                                this.lastStoreItem = e;
                            }
                        }
                    }
                ],
                storeNum: [1, 0],
                autoLoadData: [2, true],
                activityNo: [0, ''],
                isLocalLiving: [2, false],
                goodsId: [0, ''],
                trackingInfo: [3, {}],
                isVerifyView: [2, false]
            },
            d: {
                firstLoaded: false,
                storeItem: null
            },
            lifetimes: {
                created() {
                    this.locationId = '';
                },
                attached() {
                    if (this.autoLoadData) {
                        this.tryGetLocation();
                    }
                }
            },
            locationId: '',
            m: {
                s0(o) {
                    var { trackingInfo: e } = this;
                    (null == e ? void 0 : e.viewStoreList)
                        ? this.$click({
                              page_el_sn: e.viewStoreList
                          })
                        : this.standardLogClick(o);
                    (0, t.O)({
                        url: t.L.storeList,
                        params: {
                            activity_no: this.activityNo || '',
                            goods_id: this.goodsId || ''
                        }
                    });
                },
                s1(o) {
                    var e;
                    var i;
                    var a;
                    var { elSn: s } = (0, t.g)(o);
                    if (s) {
                        this.$click({
                            page_el_sn: s
                        });
                    }
                    null === (i = null === (e = this.$currentPage) || void 0 === e ? void 0 : e.$eventChannel) ||
                        void 0 === i ||
                        i.onceOnShow(337, (t) => {
                            var { storeInfo: o } = t;
                            this.s({
                                storeItem: o
                            });
                        });
                    (0, t.O)({
                        url: t.L.storeList,
                        params: {
                            activity_no: this.activityNo || '',
                            goods_id: this.goodsId || '',
                            selected_store_no: (null === (a = this.storeItem) || void 0 === a ? void 0 : a.storeNo) || '',
                            select_view: 1
                        }
                    });
                },
                callMember(o) {
                    var { phoneNo: e = 0 } = this.storeItem || {};
                    var { trackingInfo: i } = this;
                    (null == i ? void 0 : i.phonecallBtn)
                        ? this.$click({
                              page_el_sn: null == i ? void 0 : i.phonecallBtn
                          })
                        : this.standardLogClick(o);
                    if (e) {
                        t.w
                            .makePhoneCall({
                                phoneNumber: e
                            })
                            .catch((t) => {
                                this.$error({
                                    e: t,
                                    msg: 'makePhoneCall fail'
                                });
                            });
                    }
                },
                getLocation: () =>
                    new Promise(
                        (0, t._)(function (o, e) {
                            var i = false;
                            var a = setTimeout(() => {
                                i || ((i = true), e());
                            }, 3000);
                            return (0, t.G)(
                                (0, t.o)(
                                    function () {
                                        return (0, t.f)(t.w.getLocation({}), function (t) {
                                            i || ((i = true), clearTimeout(a), o(t));
                                        });
                                    },
                                    function (t) {
                                        i || ((i = true), clearTimeout(a), e(t));
                                    }
                                )
                            );
                        })
                    ),
                tryGetLocation: (0, t._)(function () {
                    var that = this;
                    var { activityNo: e, isLocalLiving: i, goodsId: a } = that;
                    return (0, t.f)((0, t.eU)('scope.userLocation'), function (s) {
                        return (0, t.d)(
                            function () {
                                if (!that.locationId && (s || i)) {
                                    return (0, t.f)(that.getLocation().catch(t.e), function (e) {
                                        return (0, t.D)(function () {
                                            if (e) {
                                                return (0, t.f)(
                                                    (0, t.eV)({
                                                        lat: null == e ? void 0 : e.latitude,
                                                        lng: null == e ? void 0 : e.longitude,
                                                        coord_type: 1
                                                    }),
                                                    function (t) {
                                                        that.locationId = t;
                                                    }
                                                );
                                            }
                                        });
                                    });
                                }
                            },
                            function () {
                                return (function () {
                                    if (s || that.autoLoadData) {
                                        return (0, t.f)(
                                            that
                                                .$baseRequest({
                                                    url: i ? '/api/ktt_local_service/local_service_query/goods_store_list' : '/api/ktt_group/group_query/query_activity_store_list',
                                                    convertToCamel: true,
                                                    convertRequestToSnake: true,
                                                    data: {
                                                        locationId: that.locationId,
                                                        size: 1,
                                                        activityNo: e || null,
                                                        goodsId: a || null
                                                    },
                                                    noErrorToast: true
                                                })
                                                .catch(t.e),
                                            function (t) {
                                                if (null == t ? void 0 : t.result) {
                                                    var { storeList: e, storeNum: i } = t.result;
                                                    if (null == e ? void 0 : e.length) {
                                                        return void that.s({
                                                            storeItem: e[0],
                                                            storeNum: i || 0
                                                        });
                                                    }
                                                }
                                                that.s({
                                                    firstLoaded: true
                                                });
                                            }
                                        );
                                    }
                                })();
                            }
                        );
                    });
                }),
                getCurrentStoreInfo() {
                    return this.storeItem;
                }
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageScan/$/eh.js'
    }
);
require('./packageScan/$/eh.js');
__wxRoute = 'packageScan/pages/localLifeVerify/localLifeVerify';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageScan/pages/localLifeVerify/localLifeVerify.js';
define(
    'packageScan/pages/localLifeVerify/localLifeVerify.js',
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

        var e;
        var r;
        var t = require('../../../@babel/runtime/w');
        var a = require('../../../c');
        var i = require('../../$/a5');
        var o = require('../../c');
        var n = require('../../$/ld');
        var d = {
            url: '/api/ktt_order/business/verification/query_order_by_voucher',
            $c: true,
            $s: true
        };
        var s = {
            url: '/api/ktt_order/business/verification/verify_voucher',
            $c: true,
            $s: true
        };
        var u = t(
            t({}, a.jl),
            {},
            {
                1: '退款中',
                2: '已退款'
            }
        );
        var c = {
            goodsCard: 7885313,
            decreaseBtn: 7885435,
            increaseBtn: 7885314,
            confirmBtn: 7885309,
            continueBtn: 7885311,
            backBtn: 7885310,
            verifyStoreCard: 7885304,
            verifyStoreMoreBtn: 7885306,
            verifyStoreSelectBtn: 7885305
        };
        (r = e || (e = {}))[(r.TO_BE_USED = 1)] = 'TO_BE_USED';
        r[(r.USED = 2)] = 'USED';
        r[(r.EXPIRED = 3)] = 'EXPIRED';
        r[(r.REFUNDING = 4)] = 'REFUNDING';
        r[(r.REFUNDED = 5)] = 'REFUNDED';
        var l = {
            CAN_VERIFY: 'CAN_VERIFY',
            HAS_VERIFY: 'HAS_VERIFY',
            VERIFY_SUCCESS: 'VERIFY_SUCCESS',
            CODE_TIME_OUT: 'CODE_TIME_OUT',
            HAS_AFTER_SALE: 'HAS_AFTER_SALE',
            INVALID_CODE: 'INVALID_CODE',
            LOAD_FAILED: 'LOAD_FAILED'
        };
        var v = /^\d+$/;
        (0, i.p)({
            pageProperties: o.k,
            data: {
                parentOrderSn: '',
                pageMode: null,
                PAGE_MODE: l,
                goodsId: '',
                thumbUrl: '',
                goodsName: '',
                goodsNumber: 0,
                payAmountStr: '',
                afterSaleStatusStr: '',
                verifyRecord: {},
                expiredTimeStr: '',
                verifyNumInput: 1,
                tracking: c,
                isLocalLifeServerOrder: false,
                activityNo: ''
            },
            voucherId: '',
            onSignIn: (0, a._)(function () {
                var that = this;
                var { voucher_id: r } = that.$query;
                that.voucherId = r;
                return (0, a.D)(function () {
                    if (r) {
                        return (0, a.a8)(that.reLoadData());
                    }
                    that.setData({
                        pageMode: l.INVALID_CODE
                    });
                });
            }),
            reLoadData: (0, a._)(function () {
                var r;
                var i;
                var that = this;
                that.$showLoading({
                    delay: 500
                });
                return (0, a.f)(
                    that
                        .$baseRequest(
                            t(
                                t({}, d),
                                {},
                                {
                                    data: {
                                        voucherId: that.voucherId
                                    }
                                }
                            )
                        )
                        .catch(a.e),
                    function (t) {
                        that.$hideLoading();
                        if (null == t ? void 0 : t.result) {
                            var { proxyNo: n, parentOrder: d, verificationLogList: s } = null == t ? void 0 : t.result;
                            var { parentOrderSn: c = '', payAmount: v = 0, subOrderList: E = [], afterSalesStatusV2: S, displayType: f, activityNo: _ } = d || {};
                            var {
                                goodsId: h = '',
                                goodsName: D = '',
                                goodsNumber: I = 0,
                                goodsSpecification: p = '',
                                thumbUrl: N = '',
                                voucherList: g
                            } = (null == E ? void 0 : E[0]) || {};
                            var { aggregateVoucherStatus: m, expireDate: y } = (null == g ? void 0 : g[0]) || {};
                            var L = {
                                parentOrderSn: c,
                                goodsId: h,
                                goodsName: D,
                                goodsSpecification: p,
                                goodsNumber: I,
                                thumbUrl: N,
                                payAmountStr: v ? a.N.price(v, 100) : '',
                                isLocalLifeServerOrder: f === a.bG.localLifeServer,
                                activityNo: _
                            };
                            [1, 2, 3, 5, 6, 7].includes(S) || [e.REFUNDED, e.REFUNDING].indexOf(m) > -1
                                ? ((L.pageMode = l.HAS_AFTER_SALE), (L.afterSaleStatusStr = u[S] || ''))
                                : m === e.USED
                                ? ((L.pageMode = l.HAS_VERIFY),
                                  (L.verifyRecord = {
                                      verifyDateStr: (null === (r = null == s ? void 0 : s[0]) || void 0 === r ? void 0 : r.verifyDate)
                                          ? a.N.formatTime(s[0].verifyDate, 'YYYY-MM-dd hh:mm:ss')
                                          : '',
                                      storeName: (null === (i = null == s ? void 0 : s[0]) || void 0 === i ? void 0 : i.storeName) || ''
                                  }))
                                : m === e.EXPIRED
                                ? ((L.pageMode = l.CODE_TIME_OUT), (L.expiredTimeStr = y ? a.N.formatTime(y, 'YYYY-MM-dd hh:mm:ss') : ''))
                                : m === e.TO_BE_USED
                                ? (L.pageMode = l.CAN_VERIFY)
                                : (L.pageMode = l.INVALID_CODE);
                            that.setData(L);
                            if (n && that.$getCurrentProxyUserNo() !== n) {
                                that.$switchUserNo(n);
                            }
                        } else {
                            that.setData({
                                pageMode: l.LOAD_FAILED
                            });
                        }
                    }
                );
            }),
            handleVerify: (0, a._)(function () {
                var e;
                var r;
                var i;
                var that = this;
                that.$click({
                    page_el_sn: c.confirmBtn
                });
                var { parentOrderSn: n, verifyNumInput: d } = that;
                var u =
                    null ===
                        (i =
                            null === (r = null === (e = that.zpSelectComponent('#store-card')) || void 0 === e ? void 0 : e.getCurrentStoreInfo) || void 0 === r
                                ? void 0
                                : r.call(e)) || void 0 === i
                        ? void 0
                        : i.storeNo;
                if (that.checkBeforeVerify()) {
                    that.$showLoading({
                        mask: true
                    });
                    return (0, a.f)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, s),
                                    {},
                                    {
                                        data: {
                                            voucherId: that.voucherId,
                                            parentOrderSn: n,
                                            verificationTimes: d,
                                            storeNo: u
                                        }
                                    }
                                )
                            )
                            .catch(a.e),
                        function (e) {
                            that.$hideLoading();
                            if (null == e ? void 0 : e.success) {
                                that.setData({
                                    pageMode: l.VERIFY_SUCCESS
                                });
                            }
                        }
                    );
                }
            }),
            checkBeforeVerify() {
                var { parentOrderSn: e, verifyNumInput: r } = this;
                return this.voucherId && e
                    ? r >= 1 ||
                          (this.$showToast({
                              title: '请填写核销数量'
                          }),
                          false)
                    : (this.$showToast({
                          title: '无效券码'
                      }),
                      false);
            },
            handleBack(e) {
                var { elSn: r } = (0, a.g)(e);
                if (r) {
                    this.$click({
                        page_el_sn: r
                    });
                }
                (0, n.a)({
                    url: a.L.localLifeScan
                });
            },
            decreaseCount(e) {
                this.$click({
                    page_el_sn: c.decreaseBtn
                });
                var { disabled: r } = (0, a.g)(e);
                r ||
                    this.setData({
                        verifyNumInput: this.verifyNumInput + 1
                    });
            },
            increaseCount(e) {
                this.$click({
                    page_el_sn: c.increaseBtn
                });
                var { disabled: r } = (0, a.g)(e);
                r ||
                    this.setData({
                        verifyNumInput: this.verifyNumInput - 1
                    });
            },
            handleCountChange(e) {
                var { value: r } = (0, a.g)(e);
                var t = Math.max(v.test(r) ? +r : this.verifyNumInput, 1);
                this.setData({
                    verifyNumInput: t
                });
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageScan/pages/localLifeVerify/localLifeVerify.js'
    }
);
require('./packageScan/pages/localLifeVerify/localLifeVerify.js');
