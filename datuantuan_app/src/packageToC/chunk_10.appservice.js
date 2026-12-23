$gwx14_XC_2 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx14_XC_2 || [];
        function gz$gwx14_XC_2_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'afe']);
                Z([[7], [3, 'editAddressWindowVisible']]);
                Z([[7], [3, 'windowTitle']]);
                Z([3, 'xc']);
                Z([3, 'body']);
                Z([3, 'xd']);
                Z([3, 'yp']);
                Z([3, 'wx/898c']);
                Z([3, 'yq']);
                Z([
                    [2, '!'],
                    [[7], [3, 'canParseAddress']]
                ]);
                Z([[7], [3, 'canParseAddress']]);
                Z([3, 'ui']);
                Z([3, 'xj']);
                Z([3, 'xk']);
                Z([[6], [[7], [3, 'districtAddress']], [3, 'hasSelectedDistrict']]);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'curAddress']], [3, 'isValid']]
                ]);
                Z([
                    [2, '&&'],
                    [
                        [2, '!'],
                        [[7], [3, 'isDetailEmpty']]
                    ],
                    [[7], [3, 'isDetailFocus']]
                ]);
                Z([3, 'um']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'addressSelectVisible']],
                    [[7], [3, 'editAddressWindowVisible']]
                ]);
                Z([3, '请选择位置']);
                Z([3, 'x_']);
                Z(z[4]);
                Z([[7], [3, 'showPermissionDialog']]);
                Z([3, 'uO']);
                Z([3, 'inner']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_1;
        }
        function gz$gwx14_XC_2_2() {
            if (__WXML_GLOBAL__.ops_cached.$gwx14_XC_2_2) {
                return __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_2;
            }
            __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_2 = [];
            (function (z) {
                var a = 11;
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'display: contents']);
                Z([3, '收货地址']);
                Z([3, 'handleSearch']);
                Z([3, 'aea']);
                Z([3, '搜索收货人姓名/手机号/地址']);
                Z([3, 'color: #9C9C9C']);
                Z([[7], [3, 'isInit']]);
                Z([[7], [3, 'addresses']]);
                Z([3, 'address_id']);
                Z([[6], [[7], [3, 'tracking']], [3, 'addressItemImpr']]);
                Z([3, 'item']);
                Z([
                    [2, '?:'],
                    [[7], [3, 'needBack']],
                    [1, 'handleChoose'],
                    [1, '']
                ]);
                Z([3, 'dd']);
                Z([[7], [3, 'item']]);
                Z([3, 'bml']);
                Z([
                    [2, '!'],
                    [[6], [[7], [3, 'item']], [3, 'isValid']]
                ]);
                Z([
                    [2, '||'],
                    [
                        [2, '||'],
                        [[6], [[7], [3, 'noShippingAddress']], [[6], [[7], [3, 'item']], [3, 'province_id']]],
                        [[6], [[7], [3, 'noShippingCities']], [[6], [[7], [3, 'item']], [3, 'city_id']]]
                    ],
                    [[6], [[7], [3, 'noShippingCities']], [[6], [[7], [3, 'item']], [3, 'district_id']]]
                ]);
                Z([
                    [2, '!'],
                    [[7], [3, 'isCtrAddress']]
                ]);
                Z([3, 'YZ']);
                Z([[6], [[7], [3, 'item']], [3, 'address_id']]);
                Z([[6], [[7], [3, 'tracking']], [3, 'setDefaultbtn']]);
                Z([
                    a,
                    [3, 'dza '],
                    [
                        [2, '?:'],
                        [
                            [2, '==='],
                            [[7], [3, 'defaultAddressId']],
                            [[6], [[7], [3, 'item']], [3, 'address_id']]
                        ],
                        [1, 'h7'],
                        [1, '']
                    ]
                ]);
                Z([
                    [2, '==='],
                    [[7], [3, 'defaultAddressId']],
                    [[6], [[7], [3, 'item']], [3, 'address_id']]
                ]);
                Z([
                    [2, '==='],
                    [[6], [[7], [3, 'addresses']], [3, 'length']],
                    [1, 0]
                ]);
                Z([
                    a,
                    [3, '暂无'],
                    [
                        [2, '?:'],
                        [[7], [3, 'searchValue']],
                        [1, '搜索结果'],
                        [1, '收货地址']
                    ]
                ]);
                Z([3, 'default']);
                Z([3, '260']);
                Z([3, 'gz3']);
                Z([3, 'addAddress']);
                Z([3, 'hk']);
                Z([[6], [[7], [3, 'tracking']], [3, 'addBtnImpr']]);
                Z([3, 'editAddrInvalid']);
                Z([3, 'saveAddrSuc']);
                Z([[7], [3, 'btnText']]);
                Z([3, 'editAddressModule']);
                Z([3, '_wxModal']);
                Z([3, 'default-addr-explain-modal']);
            })(__WXML_GLOBAL__.ops_cached.$gwx14_XC_2_2);
            return __WXML_GLOBAL__.ops_cached.$gwx14_XC_2_2;
        }
        __WXML_GLOBAL__.ops_set.$gwx14_XC_2 = z;
        __WXML_GLOBAL__.ops_init.$gwx14_XC_2 = true;
        var x = ['./packageToC/$/cu.wxml', './packageToC/pages/address/address.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx14_XC_2_1();
            var a8G = _mz(z, 'p', ['bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var t9G = _mz(z, 'v', ['class', 3, 'slot', 1], [], e, s, gg);
            var e0G = _n('v');
            _rz(z, e0G, 'class', 5, e, s, gg);
            var oBH = _n('v');
            _rz(z, oBH, 'class', 6, e, s, gg);
            var fEH = _mz(z, 'a', ['src', 7, 'vClass', 1], [], e, s, gg);
            _(oBH, fEH);
            var xCH = _v();
            _(oBH, xCH);
            if (_oz(z, 9, e, s, gg)) {
                xCH.wxVkey = 1;
            }
            var oDH = _v();
            _(oBH, oDH);
            if (_oz(z, 10, e, s, gg)) {
                oDH.wxVkey = 1;
            }
            xCH.wxXCkey = 1;
            oDH.wxXCkey = 1;
            _(e0G, oBH);
            var cFH = _mz(z, 'v', ['catchtap', 11, 'class', 1], [], e, s, gg);
            var hGH = _n('v');
            _rz(z, hGH, 'class', 13, e, s, gg);
            var oHH = _v();
            _(hGH, oHH);
            if (_oz(z, 14, e, s, gg)) {
                oHH.wxVkey = 1;
                var cIH = _v();
                _(oHH, cIH);
                if (_oz(z, 15, e, s, gg)) {
                    cIH.wxVkey = 1;
                }
                cIH.wxXCkey = 1;
            } else {
                oHH.wxVkey = 2;
            }
            oHH.wxXCkey = 1;
            _(cFH, hGH);
            _(e0G, cFH);
            var bAH = _v();
            _(e0G, bAH);
            if (_oz(z, 16, e, s, gg)) {
                bAH.wxVkey = 1;
            }
            bAH.wxXCkey = 1;
            _(t9G, e0G);
            var oJH = _n('t');
            _(t9G, oJH);
            _(a8G, t9G);
            _(r, a8G);
            var lKH = _mz(z, 'p', ['bind:close', 17, 'show', 1, 'title', 2], [], e, s, gg);
            var aLH = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 20, 'slot', 1], [], e, s, gg);
            var tMH = _n('t');
            _(aLH, tMH);
            _(lKH, aLH);
            _(r, lKH);
            var l7G = _v();
            _(r, l7G);
            if (_oz(z, 22, e, s, gg)) {
                l7G.wxVkey = 1;
                var eNH = _mz(z, 'c', ['bind:close', 23, 'closeType', 1], [], e, s, gg);
                _(l7G, eNH);
            }
            l7G.wxXCkey = 1;
            l7G.wxXCkey = 3;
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
            var z = gz$gwx14_XC_2_2();
            var oPH = _n('r');
            _rz(z, oPH, 'style', 0, e, s, gg);
            var oRH = _mz(z, 'el', ['usePlace', -1, 'title', 1], [], e, s, gg);
            _(oPH, oRH);
            var fSH = _mz(z, 'eg', ['bind:onSearch', 2, 'exClsSearchClass', 1, 'placeholder', 2, 'placeholderStyle', 3], [], e, s, gg);
            _(oPH, fSH);
            var xQH = _v();
            _(oPH, xQH);
            if (_oz(z, 6, e, s, gg)) {
                xQH.wxVkey = 1;
                var hUH = _v();
                _(xQH, hUH);
                var oVH = function (oXH, cWH, lYH, gg) {
                    var t1H = _mz(z, 'e', ['useNew', -1, 'log', 9, 'observerClass', 1], [], oXH, cWH, gg);
                    var e2H = _mz(z, 'v', ['bindtap', 11, 'class', 1, 'data-item', 2], [], oXH, cWH, gg);
                    var o4H = _n('v');
                    _rz(z, o4H, 'class', 14, oXH, cWH, gg);
                    var x5H = _v();
                    _(o4H, x5H);
                    if (_oz(z, 15, oXH, cWH, gg)) {
                        x5H.wxVkey = 1;
                    }
                    var o6H = _v();
                    _(o4H, o6H);
                    if (_oz(z, 16, oXH, cWH, gg)) {
                        o6H.wxVkey = 1;
                    }
                    x5H.wxXCkey = 1;
                    o6H.wxXCkey = 1;
                    _(e2H, o4H);
                    var b3H = _v();
                    _(e2H, b3H);
                    if (_oz(z, 17, oXH, cWH, gg)) {
                        b3H.wxVkey = 1;
                    }
                    b3H.wxXCkey = 1;
                    _(t1H, e2H);
                    var f7H = _mz(z, 'e', ['useNew', -1, 'bindtap', 18, 'data-address-id', 1, 'log', 2, 'observerClass', 3], [], oXH, cWH, gg);
                    var c8H = _n('m');
                    _rz(z, c8H, 'select', 22, oXH, cWH, gg);
                    _(f7H, c8H);
                    _(t1H, f7H);
                    _(lYH, t1H);
                    return lYH;
                };
                hUH.wxXCkey = 4;
                _2z(z, 7, oVH, e, s, gg, hUH, 'item', 'index', 'address_id');
                var cTH = _v();
                _(xQH, cTH);
                if (_oz(z, 23, e, s, gg)) {
                    cTH.wxVkey = 1;
                    var h9H = _mz(z, 'bw', ['hintText', 24, 'type', 1], [], e, s, gg);
                    _(cTH, h9H);
                }
                var o0H = _n('t');
                _rz(z, o0H, 'deltaHeight', 26, e, s, gg);
                _(xQH, o0H);
                var cAI = _n('v');
                _rz(z, cAI, 'class', 27, e, s, gg);
                var oBI = _mz(z, 'v', ['bindtap', 28, 'class', 1], [], e, s, gg);
                var lCI = _mz(z, 'e', ['useNew', -1, 'log', 30], [], e, s, gg);
                _(oBI, lCI);
                _(cAI, oBI);
                var aDI = _n('t');
                _(cAI, aDI);
                _(xQH, cAI);
                cTH.wxXCkey = 1;
                cTH.wxXCkey = 3;
            }
            var tEI = _mz(z, 'iz', ['bind:editAddrInvalid', 31, 'bind:saveAddrSuc', 1, 'btnText', 2, 'id', 3], [], e, s, gg);
            _(oPH, tEI);
            var eFI = _n('an');
            _rz(z, eFI, 'id', 35, e, s, gg);
            _(oPH, eFI);
            var bGI = _mz(z, 'i', ['canBgClose', -1, 'highlightBtn', -1, 'wxModal', -1, 'id', 36], [], e, s, gg);
            _(oPH, bGI);
            xQH.wxXCkey = 1;
            xQH.wxXCkey = 3;
            _(r, oPH);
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
                g = '$gwx14_XC_2';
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
    $gwx14_XC_2();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/$/cu.wxml'] = [$gwx14_XC_2, './packageToC/$/cu.wxml'];
} else {
    __wxAppCode__['packageToC/$/cu.wxml'] = $gwx14_XC_2('./packageToC/$/cu.wxml');
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['packageToC/pages/address/address.wxml'] = [$gwx14_XC_2, './packageToC/pages/address/address.wxml'];
} else {
    __wxAppCode__['packageToC/pages/address/address.wxml'] = $gwx14_XC_2('./packageToC/pages/address/address.wxml');
}
__wxRoute = 'packageToC/$/cu';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/$/cu.js';
define(
    'packageToC/$/cu.js',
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
        var t = require('../../c');
        var i = '选择省份';
        (0, t.p)({
            p: {
                btnText: [0, '保存并使用']
            },
            d: {
                windowTitle: '',
                mAddrMainStyle: '',
                editAddressWindowVisible: false,
                regionsSelectVisible: false,
                becomeFocus: false,
                addressSelectVisible: false,
                alreadyChooseDistrict: false,
                nearbyPOIs: [],
                showLocationAuth: false,
                isNameError: false,
                isMobileError: false,
                isAddressDetailError: false,
                curAddress: {},
                curAddressIdx: null,
                provinces: [],
                cities: [],
                districts: [],
                districtAddress: {},
                isDetailFocus: false,
                isDetailEmpty: true,
                showPermissionDialog: false,
                canParseAddress: false
            },
            lifetimes: {
                attached() {
                    var s = getCurrentPages();
                    this.page = s[s.length - 1];
                    this.addAddressLock = false;
                    this.isAuto = false;
                    this.regionsDatas = null;
                    this.inputData = {};
                    this.commonTParams = {};
                }
            },
            m: {
                preventTouchMove() {},
                setAddressControl(s) {
                    this.addressControl = s;
                },
                show: (0, t._)(function (i) {
                    if (void 0 === i) {
                        i = {};
                    }
                    var e = false;
                    var that = this;
                    that.$showLoading({
                        delay: 500
                    });
                    return (0, t.d)(
                        function () {
                            if (!that.regionsDatas) {
                                return (0, t.f)(that.addressControl.getRegionsData().catch(t.e), function (s) {
                                    if ((s = s || {}).error_msg) {
                                        that.$showToast({
                                            title: s.error_msg,
                                            icon: 'none'
                                        });
                                    }
                                    that.regionsDatas = that.addressControl.getRegions();
                                    that.regionsDatas ||
                                        (that.$showToast({
                                            title: '获取地址失败，请稍后重试',
                                            icon: 'none'
                                        }),
                                        (e = true));
                                });
                            }
                        },
                        function (a) {
                            if (e) {
                                return a;
                            }
                            var { curAddress: d, commonTParams: n, addressIdx: o } = i;
                            if (n) {
                                that.commonTParams = n;
                            }
                            var c = {
                                isNameError: false,
                                isMobileError: false,
                                isAddressDetailError: false,
                                districtAddress: {},
                                alreadyChooseDistrict: false,
                                becomeFocus: false
                            };
                            that.hideDistrictLock = false;
                            if (d) {
                                that.s(
                                    s(
                                        s({}, c),
                                        {},
                                        {
                                            curAddress: d,
                                            curAddressIdx: o,
                                            alreadyChooseDistrict: true,
                                            isDetailEmpty: !(d && d.address)
                                        }
                                    )
                                );
                                that.inputData = s(
                                    s({}, d),
                                    {},
                                    {
                                        alreadyChooseDistrict: true
                                    }
                                );
                            } else {
                                var u = {
                                    curAddress: {},
                                    alreadyChooseDistrict: false,
                                    isDetailEmpty: true
                                };
                                that.s(s(s({}, c), u));
                                that.inputData = s({}, u);
                            }
                            return (0, t.f)(
                                (0, t.bT)('scope.userLocation')
                                    .then(() => true)
                                    .catch(
                                        (s) => (
                                            that.$errorV2({
                                                error: s,
                                                allowLogged: true,
                                                name: 'get_userLocation_fail',
                                                errorCode: 17729001
                                            }),
                                            false
                                        )
                                    ),
                                function (s) {
                                    that.hasLocationAuth = s;
                                    that.uj(() => {
                                        that.uh(i);
                                    });
                                }
                            );
                        }
                    );
                }),
                uh(t) {
                    if (void 0 === t) {
                        t = {};
                    }
                    var { windowTitle: i, curAddress: e } = t;
                    var r = {};
                    if (e) {
                        r = this.uq('111', {
                            saveIndex: true
                        });
                    }
                    var a = this.us();
                    var d = s(
                        s(s({}, r), a),
                        {},
                        {
                            editAddressWindowVisible: true,
                            windowTitle: i,
                            addressText: ''
                        }
                    );
                    this.s(d);
                    this.addAddressLock = false;
                    this.isAuto = false;
                    this.imprTime = Date.now();
                    this.$hideLoading();
                },
                ui() {
                    var { regionsSelectVisible: t } = this;
                    if (!t) {
                        var i = this.uq('111');
                        var { updateAddrIndex: e } = i;
                        this.s(
                            s(
                                {
                                    regionsSelectVisible: true,
                                    becomeFocus: false,
                                    addressSelectVisible: false
                                },
                                i
                            )
                        );
                        if (e) {
                            var { curAddress: r } = this;
                            setTimeout(() => {
                                this.s({
                                    curAddress: s(s({}, r), e)
                                });
                            }, 300);
                        }
                        this.hideDistrictLock = false;
                    }
                },
                afe() {
                    this.hide();
                },
                uj(s) {
                    var that = this;
                    if (this.hasLocationAuth) {
                        var { nearbyPOIs: e } = this;
                        if (e && e.length > 0) {
                            this.ul(s, e);
                        } else {
                            this.getLocation()
                                .catch(() => {})
                                .then(
                                    (0, t._)(function (e) {
                                        if (void 0 === e) {
                                            e = {};
                                        }
                                        return (0, t.o)(
                                            function () {
                                                var { latitude: r, longitude: a } = e;
                                                return (function () {
                                                    if (r && a) {
                                                        var e = {
                                                            lat: r,
                                                            lng: a,
                                                            coord_type: 1
                                                        };
                                                        return (0, t.o)(
                                                            function () {
                                                                return (0, t.f)((0, t.dD)(e), function (t) {
                                                                    that.uk(s, t);
                                                                });
                                                            },
                                                            function (s) {
                                                                throw s;
                                                            }
                                                        );
                                                    }
                                                    if (s && 'function' == typeof s) {
                                                        s();
                                                    }
                                                })();
                                            },
                                            function () {
                                                if (s && 'function' == typeof s) {
                                                    s();
                                                }
                                            }
                                        );
                                    })
                                );
                        }
                    } else {
                        if (s && 'function' == typeof s) {
                            s();
                        }
                    }
                },
                getLocation() {
                    return new Promise((s, i) => {
                        var e = false;
                        var r = setTimeout(() => {
                            e ||
                                ((e = true),
                                this.$error({
                                    msg: 'address getLocation timeout',
                                    data: {
                                        t: '>3000'
                                    }
                                }),
                                i());
                        }, 3000);
                        t.w
                            .getLocation({
                                complete(t) {
                                    e || ((e = true), clearTimeout(r), s(t));
                                }
                            })
                            .catch((s) => {
                                e || ((e = true), clearTimeout(r), i(s));
                            });
                    });
                },
                uk(s, t) {
                    if (!t || t.length <= 0) {
                        if (s && 'function' == typeof s) {
                            s();
                        }
                    } else {
                        for (var i = [], e = 0; e < t.length; e++) {
                            var r = t[e];
                            if (r.thumb_address && r.address) {
                                i.push(r);
                            } else {
                                r.thumb_address && !r.address
                                    ? ((r.address = r.thumb_address), i.push(r))
                                    : !r.thumb_address && r.address && ((r.thumb_address = r.address), i.push(r));
                            }
                        }
                        this.ul(s, i);
                    }
                },
                ul(t, i) {
                    var e = {
                        nearbyPOIs: i
                    };
                    var { curAddress: r } = this;
                    if (!r.addressId) {
                        var a = i[0];
                        var d = {
                            provinceId: a.province_id,
                            cityId: a.city_id,
                            districtId: a.district_id
                        };
                        Object.assign(
                            this.inputData,
                            s(
                                s({}, d),
                                {},
                                {
                                    alreadyChooseDistrict: true
                                }
                            )
                        );
                        var n = this.uq('111', {
                            saveIndex: true
                        });
                        Object.assign(e, n);
                    }
                    this.s(e);
                    if (t && 'function' == typeof t) {
                        t();
                    }
                },
                um() {
                    this.s(this.uK());
                },
                un(t) {
                    if (t && t.currentTarget && t.currentTarget.dataset) {
                        var i = t.currentTarget.dataset;
                        var { index: e } = i;
                        var { nearbyPOIs: r } = this;
                        var a = r && r[e];
                        if (a) {
                            var { provinceId: d, cityId: n, districtId: o } = this.inputData;
                            (Number(a.province_id) === Number(d) && Number(a.city_id) === Number(n) && Number(a.district_id) === Number(o)) ||
                                this.$showToast({
                                    title: '省市区信息已同步修改',
                                    icon: 'none'
                                });
                            var c = {
                                provinceId: a.province_id,
                                cityId: a.city_id,
                                districtId: a.district_id,
                                address: a.thumb_address
                            };
                            Object.assign(
                                this.inputData,
                                s(
                                    s({}, c),
                                    {},
                                    {
                                        alreadyChooseDistrict: true
                                    }
                                )
                            );
                            var u = this.uq('111', {
                                saveIndex: true
                            });
                            var h = this.uK();
                            this.s(
                                s(
                                    s(s({}, u), h),
                                    {},
                                    {
                                        isDetailEmpty: !this.inputData.address
                                    }
                                )
                            );
                            this.isAuto = true;
                        }
                    }
                },
                uo() {
                    this.hasLocationAuth
                        ? this.up()
                        : this.s({
                              showLocationAuth: true
                          });
                },
                up() {
                    var { nearbyPOIs: t } = this;
                    if (t && !(t.length <= 0)) {
                        var i = this.uJ();
                        this.s(
                            s(
                                s({}, i),
                                {},
                                {
                                    addressSelectVisible: true,
                                    becomeFocus: false
                                }
                            )
                        );
                    }
                },
                uq(t, e) {
                    if (void 0 === e) {
                        e = {};
                    }
                    var r = '111' === t;
                    var a = t ? t.split('') : [1, 1, 1];
                    var { provinces: d, cities: n, districts: o } = this;
                    var { curAddress: c } = this;
                    var { alreadyChooseDistrict: u, provinceId: h, cityId: l, districtId: v, name: I, mobile: g, address: m } = this.inputData;
                    var { provinceIndex: f, cityIndex: p, districtIndex: D } = c;
                    var { setProvinceIndex: b, setCityIndex: A, setDistrictIndex: y, saveIndex: x } = e;
                    isNaN(b) || (f = b);
                    isNaN(A) || (p = A);
                    isNaN(y) || (D = y);
                    var w = {};
                    if ('1' === String(a[0])) {
                        if (d.length <= 0) {
                            d = [
                                {
                                    regionName: i
                                }
                            ].concat(this.uv(this.regionsDatas));
                        }
                        if (h && r) {
                            f = this.uA(h, d);
                        }
                        w.provinces = d;
                    }
                    if ('1' === String(a[1])) {
                        n = [
                            {
                                regionName: '选择城市'
                            }
                        ];
                        if (this.regionsDatas.length >= f && f >= 1) {
                            var T = this.regionsDatas[f - 1].children;
                            n = n.concat(this.uv(T || []));
                        }
                        if (l && r) {
                            p = this.uA(l, n);
                        }
                        w.cities = n;
                    }
                    if ('1' === String(a[2])) {
                        o = [
                            {
                                regionName: '选择地区'
                            }
                        ];
                        if (this.regionsDatas.length >= f && f >= 1 && p >= 1) {
                            var V = (this.regionsDatas[f - 1].children[p - 1] || {}).children;
                            o = o.concat(this.uv(V || []));
                        }
                        if (v && r) {
                            D = this.uA(v, o);
                        }
                        w.districts = o;
                    }
                    var _ = {
                        provinceIndex: f,
                        cityIndex: p,
                        districtIndex: D
                    };
                    var C = f >= 0;
                    var N = p >= 0;
                    Object.assign(w, {
                        curAddress: s(
                            s(s({}, c), _),
                            {},
                            {
                                name: I,
                                mobile: g,
                                address: m,
                                isProviceValid: C,
                                isCityValid: N,
                                isValid: C && N
                            }
                        ),
                        isDetailEmpty: !m
                    });
                    this.s(w);
                    var P = {
                        provinceId: (d[f] || {}).regionId,
                        cityId: (n[p] || {}).regionId,
                        districtId: (o[D] || {}).regionId
                    };
                    if (x) {
                        Object.assign(P, {
                            lastValidProviceIndex: f,
                            lastValidCityIndex: p,
                            lastValidDistrictIndex: D,
                            lastValidProvinceId: P.provinceId,
                            lastValidCityId: P.cityId,
                            lastValidDistrictId: P.districtId
                        });
                    }
                    Object.assign(this.inputData, P);
                    var E = {};
                    var L = this.us();
                    Object.assign(
                        E,
                        s(
                            {
                                alreadyChooseDistrict: u,
                                updateAddrIndex: _
                            },
                            L
                        )
                    );
                    return E;
                },
                ur: (0, t.bV)(function () {
                    Object.assign(this.inputData, {
                        address: ''
                    });
                    var { name: t, mobile: i, address: e } = this.inputData;
                    var { curAddress: r } = this;
                    this.s({
                        curAddress: s(
                            s({}, r),
                            {},
                            {
                                address: e,
                                name: t,
                                mobile: i
                            }
                        ),
                        becomeFocus: true,
                        isDetailEmpty: !e
                    });
                }),
                us() {
                    var s = {};
                    var { provinces: t, cities: i, districts: e, curAddress: r } = this;
                    var { provinceIndex: a, cityIndex: d, districtIndex: n } = r;
                    if (a > 0 && d > 0 && n > 0) {
                        var o = t[a].regionName;
                        var c = i[d].regionName;
                        var u = e[n].regionName;
                        Object.assign(s, {
                            districtAddress: {
                                provinceName: o,
                                cityName: c,
                                districtName: u,
                                hasSelectedDistrict: true
                            }
                        });
                    } else {
                        r.province && r.city && r.district
                            ? Object.assign(s, {
                                  districtAddress: {
                                      provinceName: r.province,
                                      cityName: r.city,
                                      districtName: r.district,
                                      hasSelectedDistrict: true
                                  }
                              })
                            : Object.assign(s, {
                                  districtAddress: {
                                      hasSelectedDistrict: false,
                                      selectTitle: '请选择所在位置'
                                  }
                              });
                    }
                    return s;
                },
                o7() {
                    var t = this.ut();
                    this.s(
                        s(
                            {
                                regionsSelectVisible: false
                            },
                            t
                        )
                    );
                },
                ut() {
                    var {
                        lastValidProviceIndex: t,
                        lastValidCityIndex: i,
                        lastValidDistrictIndex: e,
                        lastValidProvinceId: r,
                        lastValidCityId: a,
                        lastValidDistrictId: d
                    } = this.inputData;
                    var { curAddress: n } = this;
                    var o = {
                        curAddress: s(
                            s({}, n),
                            {},
                            {
                                provinceIndex: t,
                                cityIndex: i,
                                districtIndex: e
                            }
                        )
                    };
                    Object.assign(this.inputData, {
                        provinceId: r,
                        cityId: a,
                        districtId: d
                    });
                    return o;
                },
                uu() {
                    if (this.afg(true)) {
                        var t = this.uI();
                        this.s(
                            s(
                                s({}, t),
                                {},
                                {
                                    'curAddress.isProviceValid': true,
                                    'curAddress.isCityValid': true,
                                    'curAddress.isValid': true
                                }
                            )
                        );
                    }
                },
                checkAddress(s) {
                    if (void 0 === s) {
                        s = {};
                    }
                    var { provinceId: t, cityId: i, districtId: e } = s;
                    var r = this.uv(this.regionsDatas || []);
                    var a = this.uA(t, r);
                    if (a < 0) {
                        return false;
                    }
                    var d = this.regionsDatas[a].children;
                    var n = this.uv(d || []);
                    var o = this.uA(i, n);
                    if (o < 0) {
                        return false;
                    }
                    var c = this.regionsDatas[a].children[o].children;
                    var u = this.uv(c || []);
                    return !(this.uA(e, u) < 0);
                },
                uv(s) {
                    var t = [];
                    s.forEach((s) => {
                        t.push({
                            regionId: s.id,
                            regionName: s.region_name
                        });
                    });
                    return t;
                },
                uw() {
                    this.uy();
                },
                ux() {
                    uni.openSetting({
                        success: (s) => {
                            if (s && s.authSetting && s.authSetting['scope.userLocation']) {
                                this.hasLocationAuth = true;
                                this.uj(() => {
                                    this.up();
                                });
                            }
                        },
                        fail: () => {}
                    });
                    setTimeout(() => {
                        this.uy();
                    }, 100);
                },
                uy() {
                    this.s({
                        showLocationAuth: false
                    });
                },
                handleFocus(t) {
                    var i = t.currentTarget.id;
                    var e = this.uI();
                    var { isNameError: r } = this;
                    var a = s(
                        s({}, e),
                        {},
                        {
                            isDetailFocus: 'addressDetail' === i
                        }
                    );
                    switch (i) {
                        case 'name':
                            if (r) {
                                Object.assign(a, {
                                    isNameError: false
                                });
                            }
                            break;
                        case 'mobile':
                            Object.assign(a, {
                                isMobileError: false
                            });
                            break;
                        case 'addressDetail':
                            Object.assign(a, {
                                isAddressDetailError: false
                            });
                    }
                    this.s(a);
                },
                uA(s, t) {
                    if (null == t) {
                        return -1;
                    }
                    for (var i = 0; i < t.length; ++i) {
                        var e = t[i];
                        if (parseInt(e.regionId, 10) === parseInt(s, 10)) {
                            return i;
                        }
                    }
                    return -1;
                },
                uB(s) {
                    var { value: t } = s.detail;
                    this.inputData.name = t;
                },
                uC(s) {
                    var { value: t } = s.detail;
                    this.inputData.mobile = t;
                },
                uD(s) {
                    var { value: t } = s.detail;
                    this.inputData.address = t;
                    this.uG(s);
                    this.s({
                        isDetailEmpty: !t
                    });
                },
                uF(s) {
                    var t = s.detail.value;
                    this.s({
                        isDetailFocus: false,
                        'curAddress.address': t
                    });
                    this.uG(s);
                },
                uG(s) {
                    var t = s.detail.value;
                    return t && t.length > 100
                        ? (this.s({
                              isAddressDetailError: true
                          }),
                          false)
                        : (this.s({
                              isAddressDetailError: false
                          }),
                          true);
                },
                o8(s) {
                    if (!this.hideDistrictLock) {
                        var t = s.detail.value || [];
                        var i = Number(t[0]);
                        var e = Number(t[1]);
                        var r = Number(t[2]);
                        var { curAddress: a } = this;
                        var { provinceIndex: d, cityIndex: n, districtIndex: o } = a;
                        i !== d
                            ? this.uq('011', {
                                  setProvinceIndex: i,
                                  setCityIndex: 0,
                                  setDistrictIndex: 0
                              })
                            : e !== n
                            ? this.uq('001', {
                                  setProvinceIndex: i,
                                  setCityIndex: e,
                                  setDistrictIndex: 0
                              })
                            : r !== o &&
                              this.uq('000', {
                                  setProvinceIndex: i,
                                  setCityIndex: e,
                                  setDistrictIndex: r
                              });
                    }
                },
                uH: (0, t.bV)(function () {
                    if (!this.addAddressLock) {
                        var { name: s, mobile: t, address: i, addressId: e, isDefaultAddress: r, provinceId: a, cityId: d, districtId: n } = this.inputData;
                        if (this.verifyAddressInfoValid()) {
                            this.$showLoading();
                            this.s({
                                becomeFocus: false
                            });
                            var o = {
                                name: s,
                                mobile: t,
                                address: i,
                                provinceId: a,
                                cityId: d,
                                districtId: n
                            };
                            ((s) => {
                                Object.keys(s).forEach((t) => {
                                    var i = s[t];
                                    if ('string' == typeof i && i) {
                                        s[t] = 'mobile' === t ? i.replace(/\s*/g, '') : i.trim();
                                    }
                                });
                            })(o);
                            this.addAddressLock = true;
                            e
                                ? ((o.isDefaultAddress = r),
                                  (o.addressId = e),
                                  this.addressControl.modifyAddress(o, (s) => {
                                      this.processSaveAddr(s, o);
                                  }))
                                : this.addressControl.createAddress(o, (s) => {
                                      this.processSaveAddr(s, o);
                                  });
                        }
                    }
                }),
                processSaveAddr(s, t) {
                    if (void 0 === s) {
                        s = {};
                    }
                    this.$hideLoading();
                    if ('43871' == '' + s.error_code && s.result && s.result.need_recheck) {
                        this.$showToast({
                            title: s.result.recheck_msg || '收件人信息存在敏感词汇，请修改后保存',
                            icon: 'none'
                        });
                        var { result: i } = s;
                        if (i) {
                            var { address: e, name: r } = i;
                            if (e && e.length > 0 && this.aff(e)) {
                                this.s({
                                    isAddressDetailError: true
                                });
                            }
                            if (r && r.length > 0 && this.aff(r)) {
                                this.s({
                                    isNameError: true
                                });
                            }
                        }
                    } else if (s.error_code && s.error_msg) {
                        this.$showToast({
                            title: s.error_msg
                        });
                        if (43014 === s.error_code) {
                            this.s({
                                isMobileError: true
                            });
                        }
                    } else {
                        this.hide();
                        var { curAddress: a } = this;
                        this.t('saveAddrSuc', {
                            saveRlt: s,
                            curAddress: a,
                            params: t
                        });
                    }
                    this.addAddressLock = false;
                },
                aff(s) {
                    var t = false;
                    s.some((s) => !!s.sensitive && ((t = true), true));
                    return t;
                },
                hide() {
                    var t = this.uI();
                    this.s(
                        s(
                            s({}, t),
                            {},
                            {
                                editAddressWindowVisible: false,
                                canParseAddress: false
                            }
                        )
                    );
                },
                uI(t) {
                    var i = s(s({}, this.uJ()), this.uK());
                    if (t) {
                        this.s(i);
                    }
                    return i;
                },
                uJ() {
                    this.hideDistrictLock = true;
                    var { curAddress: s, regionsSelectVisible: t } = this;
                    if (t) {
                        var { provinceIndex: i, cityIndex: e, districtIndex: r } = s;
                        var { provinceId: a, cityId: d, districtId: n } = this.inputData;
                        var o = {
                            regionsSelectVisible: false
                        };
                        if (i > 0 && e > 0 && r > 0) {
                            Object.assign(this.inputData, {
                                lastValidProviceIndex: i,
                                lastValidCityIndex: e,
                                lastValidDistrictIndex: r,
                                lastValidProvinceId: a,
                                lastValidCityId: d,
                                lastValidDistrictId: n,
                                alreadyChooseDistrict: true
                            });
                            var c = this.us();
                            Object.assign(
                                o,
                                {
                                    alreadyChooseDistrict: true
                                },
                                c
                            );
                        } else {
                            var u = this.ut();
                            Object.assign(o, u);
                        }
                        return o;
                    }
                    return {};
                },
                uK: () => ({
                    addressSelectVisible: false
                }),
                verifyAddressInfoValid() {
                    return this.uL() && this.uM() && this.afg(false);
                },
                uL() {
                    var { name: s } = this.inputData;
                    return (0, t.aE)(s)
                        ? (this.$showToast({
                              title: '请输入收货人'
                          }),
                          false)
                        : !(
                              s &&
                              s.length > 20 &&
                              (this.$showToast({
                                  title: '名字不能超过20个字'
                              }),
                              this.s({
                                  isNameError: true
                              }),
                              1)
                          );
                },
                uM() {
                    var { mobile: s } = this.inputData;
                    return (
                        !(!s || s.length <= 0) ||
                        (this.$showToast({
                            title: '请输入联系电话',
                            icon: 'none'
                        }),
                        false)
                    );
                },
                afg(s) {
                    var { provinceId: i, cityId: e, districtId: r, address: a } = this.inputData;
                    if (!i) {
                        this.$showToast({
                            title: '请先选择省份',
                            icon: 'none'
                        });
                        return false;
                    }
                    if (!e) {
                        this.$showToast({
                            title: '请先选择城市',
                            icon: 'none'
                        });
                        return false;
                    }
                    if (!r) {
                        this.$showToast({
                            title: '请选择地区',
                            icon: 'none'
                        });
                        return false;
                    }
                    if (!s) {
                        if ((0, t.aE)(a)) {
                            this.$showToast({
                                title: '请输入详细地址',
                                icon: 'none'
                            });
                            return false;
                        }
                        if (a.match(/\uD83C[\uDF00-\uDFFF]|\uD83D[\uDC00-\uDE4F]/g)) {
                            this.$showToast({
                                title: '详细地址中不能包含表情符',
                                icon: 'none'
                            });
                            return false;
                        }
                        if (a && a.length > 100) {
                            this.$showToast({
                                title: '地址填写过长',
                                icon: 'none'
                            });
                            this.s({
                                isAddressDetailError: true
                            });
                            return false;
                        }
                        if (/^[0-9]*$/.test(a)) {
                            this.$showToast({
                                title: '详细地址不能全为数字',
                                icon: 'none'
                            });
                            this.s({
                                isAddressDetailError: true
                            });
                            return false;
                        }
                    }
                    return true;
                },
                afh() {
                    var { hideParseArea: s } = this;
                    this.s({
                        hideParseArea: !s
                    });
                },
                uP(s) {
                    var { value: t } = s.detail;
                    this.s({
                        addressText: t
                    });
                },
                uQ: (0, t.bV)(function () {
                    this.s({
                        addressText: '',
                        canParseAddress: false
                    });
                }),
                uR: (0, t.bV)(
                    (0, t._)(function () {
                        var that = this;
                        return (0, t.f)(t.w.getClipboardData().catch(t.e), function (t) {
                            if (null == t ? void 0 : t.data) {
                                that.s({
                                    addressText: t.data
                                });
                            }
                            that.s({
                                canParseAddress: true
                            });
                            that.parseAddressText();
                        });
                    })
                ),
                parseAddressText: (0, t.bV)(
                    (0, t._)(function () {
                        var that = this;
                        var { addressText: i } = that;
                        if (i) {
                            that.$infoByBatch({
                                name: 'parseAddressText click',
                                data: i
                            });
                            return (0, t.G)(
                                (0, t.o)(
                                    function () {
                                        return (0, t.f)(that.addressControl.analyzeAddress(i), function (t) {
                                            if (t) {
                                                that.$showToast({
                                                    title: '地址识别成功'
                                                });
                                                that.updateCurAddress(t);
                                            }
                                        });
                                    },
                                    function () {
                                        that.$showToast({
                                            title: '地址识别失败，请按照示例格式复制'
                                        });
                                    }
                                )
                            );
                        }
                        that.$showToast({
                            title: '暂无地址，请复制或输入后重试'
                        });
                    })
                ),
                updateCurAddress(t) {
                    var { curAddress: i } = this;
                    if (i && i.addressId) {
                        t.addressId = i.addressId;
                    }
                    this.s({
                        curAddress: t,
                        alreadyChooseDistrict: true,
                        isDetailEmpty: !(t && t.address)
                    });
                    this.inputData = s(
                        s({}, t),
                        {},
                        {
                            alreadyChooseDistrict: true
                        }
                    );
                    var e = {};
                    if (t) {
                        e = this.uq('111', {
                            saveIndex: true
                        });
                    }
                    var r = this.us();
                    var a = s(
                        s(s({}, e), r),
                        {},
                        {
                            editAddressWindowVisible: true
                        }
                    );
                    this.s(a);
                },
                uO() {
                    this.s({
                        showPermissionDialog: false
                    });
                },
                uS: (0, t._)(function (s) {
                    var that = this;
                    var e = Number(s.currentTarget.dataset.pcode);
                    return (0, t.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gateway/user/setting/common/c_modify',
                                data: {
                                    clipboard_read_state: e
                                }
                            })
                            .catch(() => {}),
                        function () {
                            that.uO();
                            (1 !== e && 2 !== e) || that.uR();
                        }
                    );
                }),
                uT: (0, t._)(function () {
                    var that = this;
                    return (0, t.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gateway/user/setting/clipboard_read_state/query',
                                data: {}
                            })
                            .catch(() => ({
                                clipboard_read_state: 0
                            })),
                        function (i) {
                            var e = (0, t.k)(i, 'result.clipboard_read_state') || 0;
                            2 === Number(e)
                                ? that.uR()
                                : that.s({
                                      showPermissionDialog: true
                                  });
                        }
                    );
                })
            }
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'packageToC/$/cu.js'
    }
);
require('./packageToC/$/cu.js');
__wxRoute = 'packageToC/pages/address/address';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'packageToC/pages/address/address.js';
define(
    'packageToC/pages/address/address.js',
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

        var d = require('../../../@babel/runtime/a');
        var e = require('../../../@babel/runtime/w');
        var s = require('../../../c');
        var t = require('../../$/kn');
        var i = require('../../c');
        var r = require('../../$/k0');
        var a = {
            url: '/api/origenes/addresses',
            noDataLog: true
        };
        var n = {
            url: '/api/origenes/address',
            noDataLog: true
        };
        var o = {
            url: '/api/origenes/address_info/{address_id}',
            noDataLog: true
        };
        var l = {
            url: '/api/origenes/address/delete/{address_id}',
            noDataLog: true
        };
        var c = e(
            e({}, s.dH),
            {},
            {
                modifyAddress: (0, s._)(function (d, t) {
                    var that = this;
                    return (0, s.o)(
                        function () {
                            if (d.provinceId && d.cityId && d.districtId) {
                                var r = that.formatAddressParams(d);
                                return (0, s.f)(
                                    (0, s.b)(
                                        e(
                                            e({}, o),
                                            {},
                                            {
                                                url: o.url.replace('{address_id}', d.addressId),
                                                data: r
                                            }
                                        )
                                    ),
                                    function (e) {
                                        true === e.result
                                            ? that.getAddressDetail(d.addressId, (d) => {
                                                  d.errorCode ? t && t(e) : t && t(d);
                                              })
                                            : t && t(e);
                                    }
                                );
                            }
                            t({
                                errorCode: 41428,
                                errorMsg: '非法地址'
                            });
                        },
                        function (d) {
                            if (t) {
                                t(d);
                            }
                        }
                    );
                }),
                getAddressDetail(d, i) {
                    (0, s.b)(
                        e(
                            e({}, t.g),
                            {},
                            {
                                url: t.g.url.replace('{address_id}', d),
                                convertToCamel: true
                            }
                        )
                    ).then(
                        (d) => {
                            if (i) {
                                i(d);
                            }
                        },
                        (d) => {
                            if (i) {
                                i({
                                    errorCode: d.error_code,
                                    errorMsg: d.error_msg
                                });
                            }
                        }
                    );
                },
                createAddress: (0, s._)(function (d, t) {
                    var that = this;
                    return (0, s.o)(
                        function () {
                            if (d.provinceId && d.cityId && d.districtId) {
                                var r = that.formatAddressParams(d);
                                return (0, s.f)(
                                    (0, s.b)(
                                        e(
                                            e({}, n),
                                            {},
                                            {
                                                data: r
                                            }
                                        )
                                    ),
                                    function (d) {
                                        var e = d && d.address_id;
                                        e
                                            ? that.getAddressDetail(e, (e) => {
                                                  e.errorCode ? t && t(d) : t && t(e);
                                              })
                                            : t && t(d);
                                    }
                                );
                            }
                        },
                        function (d) {
                            if (t) {
                                t(d);
                            }
                        }
                    );
                }),
                deleteAddress: function (d) {
                    return (0, s.f)(
                        (0, s.o)(
                            function () {
                                var { deleteAddressId: t, newDefaultAddressId: i } = d;
                                var r = {
                                    default_id: i
                                };
                                return (0, s.f)(
                                    (0, s.b)(
                                        e(
                                            e({}, l),
                                            {},
                                            {
                                                url: l.url.replace('{address_id}', t),
                                                data: r
                                            }
                                        )
                                    )
                                );
                            },
                            function (d) {
                                return d;
                            }
                        )
                    );
                },
                formatAddressParams(d) {
                    var e = {
                        name: d.name,
                        mobile: d.mobile,
                        province_id: d.provinceId,
                        city_id: d.cityId,
                        district_id: d.districtId,
                        address: d.address
                    };
                    if (d.isDefaultAddress) {
                        e.is_default = 1;
                    }
                    return e;
                }
            }
        );
        var u = {
            url: '/api/ktt_gateway/user/setting/common/c_modify',
            $c: true,
            $s: true
        };
        var h = {
            addressItemImpr: 3433459,
            setDefaultbtn: 8493700,
            editBtnClick: 3433461,
            deleteBtnClick: 8496773,
            addressItemSelectBtnClick: 3433460,
            addBtnImpr: 3433462,
            addBtnClick: 3433463
        };
        var f = (d) => (
            (d.addressDetail = d.province + (d.city === d.province ? '' : d.city) + d.district + d.address),
            (d.isValid = !d.address_check || (d.address_check.is_validate_province_id && d.address_check.is_validate_city_id)),
            (d.isProviceValid = d.isValid || d.address_check.is_validate_province_id),
            (d.isCityValid = d.isValid || d.address_check.is_validate_city_id),
            d
        );
        var A = (d, e) => (d || []).filter((d) => d.name.indexOf(e) > -1 || d.mobile.indexOf(e) > -1 || (d.addressDetail || '').indexOf(e) > -1);
        (0, s.f_)({
            pageProperties: i.d,
            noNeedProxy: true,
            data: {
                addresses: [],
                choosedId: '',
                isInit: false,
                noShippingAddress: {},
                noShippingCities: {},
                searchValue: '',
                btnText: '',
                needBack: true,
                isCtrAddress: false,
                isFromModify: false,
                defaultAddressId: '',
                showDefaultAddressDeletedTip: false,
                defaultAddressExplainInfo: null,
                tracking: h
            },
            initProperties: {
                params: void 0,
                localAddressList: void 0,
                editAddressModule: null,
                actionLock: false,
                defaultAddressSetting: false
            },
            methods: {
                onSign(d) {
                    var { choosed_id: e = '', is_ctr_address: s = false, address_scene: t, is_from_modify: i } = d;
                    var r = s ? '保存' : '保存并使用';
                    var a = !s;
                    var n = false;
                    this.s({
                        isFromModify: !!i
                    });
                    if ('1' === t) {
                        r = '保存并支付';
                        a = true;
                        n = true;
                    }
                    this.params = d;
                    this.loadAddresses().then(() => {
                        this.getCostTemplate();
                        this.YY();
                        this.$setDataAsync({
                            btnText: r,
                            needBack: a,
                            choosedId: e,
                            isCtrAddress: !!s,
                            isInit: true
                        }).then(() => {
                            if (n) {
                                var { addresses: d } = this;
                                var s = d.findIndex((d) => d.address_id === e);
                                if (s >= 0) {
                                    this._YU(s);
                                }
                            }
                        });
                    });
                },
                loadAddresses: (0, s._)(function () {
                    var that = this;
                    that.$showLoading({
                        title: '加载中'
                    });
                    return (0, s.f)(
                        (0, s.b)(
                            e(
                                e({}, a),
                                {},
                                {
                                    data: {}
                                }
                            )
                        ).catch(s.e),
                        function (e) {
                            var s = ((e = e || []) || []).map(f);
                            that.localAddressList = s;
                            that.$hideLoading();
                            that.s({
                                addresses: s
                            });
                        }
                    );
                }),
                addAddress() {
                    this.$click({
                        page_el_sn: h.addBtnClick
                    });
                    this.editAddressModule.show({
                        windowTitle: '添加新地址'
                    });
                },
                editAddrInvalid(d) {
                    if (void 0 === d) {
                        d = {};
                    }
                    var { curAddress: e } = (0, s.g)(d);
                    if (e) {
                        var { addressId: t } = e;
                        var { addresses: i } = this;
                        var r = 0;
                        i.some((d, e) => d.address_id === t && ((r = e), true));
                        this.execDeleteAddress(
                            {
                                deleteAddressId: t,
                                deleteIndex: r
                            },
                            () => {
                                this.editAddressModule.show({
                                    windowTitle: '添加新地址'
                                });
                            }
                        );
                    }
                },
                _YU(d) {
                    var { addresses: e } = this;
                    this.editAddressModule.show({
                        windowTitle: '编辑地址',
                        curAddress: (0, s.gA)(e[d]),
                        addressIdx: d
                    });
                },
                editAddress(d) {
                    var { index: e } = (0, s.g)(d);
                    this.$click({
                        page_el_sn: h.editBtnClick
                    });
                    this._YU(e);
                },
                execDeleteAddress: (0, s._)(function (d, e) {
                    if (void 0 === d) {
                        d = {};
                    }
                    var that = this;
                    if (!that.actionLock) {
                        that.actionLock = true;
                        that.$showLoading();
                        var { deleteAddressId: i, deleteIndex: r } = d;
                        var { addresses: a } = that;
                        var n = null;
                        if (a.length > 1) {
                            var o = a[(r + 1) % a.length];
                            if (o) {
                                n = o.addressId;
                            }
                        }
                        return (0, s.f)(
                            c
                                .deleteAddress({
                                    deleteAddressId: i,
                                    newDefaultAddressId: n
                                })
                                .catch((d) => {}),
                            function (d) {
                                d = d || {};
                                that.$hideLoading();
                                if (d.error_code) {
                                    (0, s.h)({
                                        title: d.error_msg || '删除地址失败',
                                        icon: 'none'
                                    });
                                } else {
                                    if (d.default_id) {
                                        var n = [...a];
                                        n.splice(r, 1);
                                        that.s({
                                            addresses: n
                                        });
                                        that.updateLocalAddressList({
                                            deleteAddressId: i
                                        });
                                    }
                                    (0, s.h)({
                                        title: '删除地址成功',
                                        icon: 'none'
                                    });
                                }
                                that.actionLock = false;
                                if (e) {
                                    e(!d.error_code);
                                }
                            }
                        );
                    }
                }),
                updateLocalAddressList: (0, s._)(function (d) {
                    var { deleteAddressId: e, saveAddress: t, addAddress: i } = d;
                    var that = this;
                    return (0, s.d)(
                        function () {
                            if (e) {
                                that.localAddressList = that.localAddressList.filter((d) => d.address_id !== e);
                                return (0, s.D)(function () {
                                    if (e && e === that.defaultAddressId) {
                                        return (0, s.a8)(that.setDefaultAddress('', true));
                                    }
                                });
                            }
                        },
                        function () {
                            if (t) {
                                that.localAddressList = that.localAddressList.map((d) => (d.address_id === t.address_id ? t : d));
                            }
                            if (i) {
                                that.localAddressList.push(i);
                            }
                            that.Y0();
                        }
                    );
                }),
                _YV(d) {
                    var { choosedId: e, provinceId: t, cityId: i, districtId: r } = d;
                    var { noShippingAddress: a, noShippingCities: n } = this;
                    if (!(a[t] || n[i] || n[r])) {
                        this.s({
                            choosedId: e
                        });
                        return true;
                    }
                    (0, s.h)({
                        title: '选择地址超出配送范围',
                        icon: 'none'
                    });
                },
                YW() {
                    var { choosedId: d } = this;
                    s.J.trigger(126, d);
                    s.w
                        .setStorage({
                            key: '12',
                            data: d
                        })
                        .catch(s.e);
                    (0, s.dy)();
                },
                handleChoose(d) {
                    this.$click({
                        page_el_sn: h.addressItemSelectBtnClick
                    });
                    var { item: e } = (0, s.g)(d);
                    this.YX(e);
                },
                YX(d) {
                    if (this.needBack) {
                        var { address_id: e, province_id: s, city_id: t, district_id: i } = d || {};
                        if (
                            this._YV({
                                choosedId: e,
                                provinceId: s,
                                cityId: t,
                                districtId: i
                            })
                        ) {
                            this.YW();
                        }
                    }
                },
                onReady() {
                    this.editAddressModule = this.zpSelectComponent('#editAddressModule') || {};
                    this.editAddressModule.setAddressControl(c);
                },
                saveAddrSuc(e) {
                    var { saveRlt: t, curAddress: i, params: r } = (0, s.g)(e);
                    var { addresses: a } = this;
                    if (t) {
                        var n = f((0, s.hx)(t));
                        if (i && !i.addressId) {
                            this.s({
                                addresses: a.concat(n),
                                choosedId: t.addressId
                            });
                            this.updateLocalAddressList({
                                addAddress: n
                            });
                            try {
                                uni.setStorage({
                                    key: '12',
                                    data: t.addressId
                                });
                            } catch (e) {
                                console.log('CatchClause', e);
                                console.log('CatchClause', e);
                                (0, s.aJ)({
                                    e: e,
                                    msg: 'set localStorage fail'
                                });
                            }
                            (0, s.h)({
                                title: '地址添加成功',
                                icon: 'none'
                            });
                        } else {
                            var o = a.map((d) => d.address_id).indexOf(t.addressId);
                            o > -1
                                ? (this.s(d(d({}, 'addresses[' + o + ']', n), 'choosedId', t.addressId)),
                                  this.updateLocalAddressList({
                                      saveAddress: n
                                  }))
                                : this.loadAddresses();
                            (0, s.h)({
                                title: '地址修改成功',
                                icon: 'none'
                            });
                        }
                    } else {
                        this.loadAddresses();
                    }
                    if (
                        this._YV({
                            choosedId: t.addressId,
                            provinceId: r.provinceId,
                            cityId: r.cityId
                        }) &&
                        t &&
                        this.needBack
                    ) {
                        this.YW();
                    }
                },
                getCostTemplate() {
                    if (this.params.need_check_no_shipping) {
                        s.J.listen(149, (d) => {
                            var { noShippingAddress: e, noShippingCities: s } = d;
                            this.s({
                                noShippingAddress: e,
                                noShippingCities: s
                            });
                        });
                    }
                },
                deleteAddress: (0, s._)(function (d) {
                    var that = this;
                    var { deleteAddressId: t, deleteIndex: i } = (0, s.g)(d);
                    that.$click({
                        page_el_sn: h.deleteBtnClick
                    });
                    return (0, s.f)(
                        that.$showModal({
                            content: '确认删除此地址？',
                            cancelText: '删除',
                            confirmText: '取消'
                        }),
                        function (d) {
                            if (null == d ? void 0 : d.cancel) {
                                that.execDeleteAddress(
                                    {
                                        deleteAddressId: t,
                                        deleteIndex: i
                                    },
                                    (d) => {
                                        if (d) {
                                            that.editAddressModule.hide();
                                            if (t === that.choosedId) {
                                                that.s({
                                                    choosedId: ''
                                                }),
                                                    s.J.trigger(126, ''),
                                                    s.w
                                                        .setStorage({
                                                            key: '12',
                                                            data: ''
                                                        })
                                                        .catch(s.e);
                                            }
                                        }
                                    }
                                );
                            }
                        }
                    );
                }),
                handleSearch(d) {
                    var { value: e } = (0, s.g)(d);
                    this.s({
                        searchValue: e
                    });
                    e
                        ? this.s({
                              addresses: A(this.localAddressList, e)
                          })
                        : this.s({
                              addresses: this.localAddressList
                          });
                },
                YY: function () {
                    var that = this;
                    return (0, s.A)(r.l, function (e) {
                        that.s({
                            defaultAddressId: ((null == e ? void 0 : e.defaultAddressId) || '') + ''
                        });
                        that.Y0();
                    });
                },
                YZ(d) {
                    var { defaultAddressId: e } = this;
                    var { addressId: t } = (0, s.g)(d);
                    var i = e && e === t ? '' : t;
                    this.$click({
                        page_el_sn: h.setDefaultbtn
                    });
                    this.setDefaultAddress(i);
                },
                setDefaultAddress: (0, s._)(function (d, t) {
                    if (void 0 === d) {
                        d = '';
                    }
                    if (void 0 === t) {
                        t = false;
                    }
                    var i;
                    var r;
                    var a;
                    var that = this;
                    if (!that.defaultAddressSetting) {
                        that.defaultAddressSetting = true;
                        if (!t) {
                            that.$showLoading();
                        }
                        return (0, s.f)(
                            that
                                .$baseRequest(
                                    e(
                                        e({}, u),
                                        {},
                                        {
                                            noErrorToast: t,
                                            data: {
                                                defaultAddressVo: {
                                                    defaultAddressId: d || null
                                                }
                                            }
                                        }
                                    )
                                )
                                .catch(s.e),
                            function (e) {
                                that.defaultAddressSetting = false;
                                if (!t) {
                                    that.$hideLoading();
                                }
                                return (0, s.D)(function () {
                                    if (null == e ? void 0 : e.result) {
                                        return (0, s.D)(function () {
                                            if (d) {
                                                var e = null === (i = that.localAddressList) || void 0 === i ? void 0 : i.find((e) => e.address_id === d);
                                                that.s({
                                                    defaultAddressExplainInfo: e,
                                                    defaultAddressId: d
                                                });
                                                return (0, s.f)(
                                                    null === (a = null === (r = that.zpSelectComponent('#default-addr-explain-modal')) || void 0 === r ? void 0 : r.showModal) ||
                                                        void 0 === a
                                                        ? void 0
                                                        : a
                                                              .call(r, {
                                                                  confirmText: '我知道了'
                                                              })
                                                              .catch(s.e),
                                                    function () {
                                                        that.YX(e);
                                                    }
                                                );
                                            }
                                            that.s({
                                                defaultAddressId: ''
                                            });
                                        });
                                    }
                                });
                            }
                        );
                    }
                }),
                Y0() {
                    var { defaultAddressId: d } = this;
                    this.s({
                        showDefaultAddressDeletedTip: !!d && !(this.localAddressList || []).find((e) => e.address_id === d)
                    });
                },
                Y1: (0, s._)(function () {
                    var that = this;
                    return (0, s.f)(s.w.chooseAddress(), function (e) {
                        var { userName: t, nationalCode: i, detailInfo: r, telNumber: a } = e || {};
                        return (0, s.f)(
                            that
                                .$baseRequest({
                                    url: '/api/origenes/address/weixin',
                                    $e: true,
                                    data: {
                                        national_code: i,
                                        address: r,
                                        name: t,
                                        mobile: a
                                    }
                                })
                                .catch(
                                    (0, s._)(function (e) {
                                        var { errorMsg: i } = e || {};
                                        return (0, s.f)(
                                            (0, s.aj)({
                                                title: i || '添加失败'
                                            }),
                                            function () {
                                                that.editAddressModule.show({
                                                    windowTitle: '添加新地址',
                                                    curAddress: {
                                                        address: r,
                                                        mobile: a,
                                                        name: t
                                                    }
                                                });
                                            }
                                        );
                                    })
                                ),
                            function (e) {
                                if (null == e ? void 0 : e.address_id) {
                                    that.$addNextShowCallback(() => {
                                        that.$showToast({
                                            title: '添加成功'
                                        });
                                    });
                                    var s = f(e);
                                    that.s({
                                        addresses: (that.addresses || []).concat(s)
                                    });
                                    that.updateLocalAddressList({
                                        addAddress: s
                                    });
                                }
                            }
                        );
                    });
                })
            }
        });
    },
    {
        isPage: true,
        isComponent: true,
        currentFile: 'packageToC/pages/address/address.js'
    }
);
require('./packageToC/pages/address/address.js');
