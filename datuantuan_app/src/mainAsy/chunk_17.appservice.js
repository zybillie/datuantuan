$gwx3_XC_11 = (function (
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
        var z = __WXML_GLOBAL__.ops_set.$gwx3_XC_11 || [];
        function gz$gwx3_XC_11_1() {
            if (__WXML_GLOBAL__.ops_cached.$gwx3_XC_11_1) {
                return __WXML_GLOBAL__.ops_cached.$gwx3_XC_11_1;
            }
            __WXML_GLOBAL__.ops_cached.$gwx3_XC_11_1 = [];
            (function (z) {
                function Z(ops) {
                    z.push(ops);
                }
                Z([3, 'close']);
                Z([[7], [3, 'show']]);
                Z([3, '修改订单信息']);
                Z([3, 'body']);
                Z([3, 'a_c']);
                Z([[6], [[7], [3, 'item']], [3, 'isReceiver']]);
                Z([3, 'xc']);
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
                Z([3, 'wx/73b1']);
                Z([3, 'a_1']);
                Z([[7], [3, 'showClearBtn']]);
                Z([3, 'index']);
                Z([3, 'customItem']);
                Z([[6], [[7], [3, 'item']], [3, 'customList']]);
                Z(z[17]);
                Z([
                    [2, '!=='],
                    [[6], [[7], [3, 'customItem']], [3, 'type']],
                    [[6], [[7], [3, 'CUSTOM_TYPE']], [3, 'PICTURE']]
                ]);
                Z([
                    [2, '&&'],
                    [[7], [3, 'regionsSelectVisible']],
                    [[7], [3, 'editAddressWindowVisible']]
                ]);
                Z([[7], [3, 'showLocationAuth']]);
                Z([
                    [2, '!'],
                    [[7], [3, 'hasTabBr']]
                ]);
                Z([3, 'um']);
                Z([
                    [2, '&&'],
                    [[7], [3, 'addressSelectVisible']],
                    [[7], [3, 'editAddressWindowVisible']]
                ]);
                Z([3, '请选择位置']);
                Z([3, 'x_']);
                Z(z[3]);
                Z([[7], [3, 'showPermissionDialog']]);
                Z([3, 'uO']);
                Z([3, 'inner']);
            })(__WXML_GLOBAL__.ops_cached.$gwx3_XC_11_1);
            return __WXML_GLOBAL__.ops_cached.$gwx3_XC_11_1;
        }
        __WXML_GLOBAL__.ops_set.$gwx3_XC_11 = z;
        __WXML_GLOBAL__.ops_init.$gwx3_XC_11 = true;
        var x = ['./mainAsy/a/b5.wxml'];
        d_[x[0]] = {};
        var m0 = function (e, s, r, gg) {
            var z = gz$gwx3_XC_11_1();
            var b7D = _mz(z, 'p', ['slow', -1, 'bind:close', 0, 'show', 1, 'title', 1], [], e, s, gg);
            var o8D = _n('v');
            _rz(z, o8D, 'slot', 3, e, s, gg);
            var cBE = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 4], [], e, s, gg);
            var hCE = _v();
            _(cBE, hCE);
            if (_oz(z, 5, e, s, gg)) {
                hCE.wxVkey = 1;
                var oDE = _n('v');
                _rz(z, oDE, 'class', 6, e, s, gg);
                var oFE = _n('v');
                _rz(z, oFE, 'class', 7, e, s, gg);
                var tIE = _mz(z, 'a', ['src', 8, 'vClass', 1], [], e, s, gg);
                _(oFE, tIE);
                var lGE = _v();
                _(oFE, lGE);
                if (_oz(z, 10, e, s, gg)) {
                    lGE.wxVkey = 1;
                }
                var aHE = _v();
                _(oFE, aHE);
                if (_oz(z, 11, e, s, gg)) {
                    aHE.wxVkey = 1;
                }
                lGE.wxXCkey = 1;
                aHE.wxXCkey = 1;
                _(oDE, oFE);
                var eJE = _mz(z, 'v', ['catchtap', 12, 'class', 1], [], e, s, gg);
                var bKE = _mz(z, 'a', ['src', 14, 'vClass', 1], [], e, s, gg);
                _(eJE, bKE);
                _(oDE, eJE);
                var cEE = _v();
                _(oDE, cEE);
                if (_oz(z, 16, e, s, gg)) {
                    cEE.wxVkey = 1;
                }
                cEE.wxXCkey = 1;
                _(hCE, oDE);
            }
            var oLE = _v();
            _(cBE, oLE);
            var xME = function (fOE, oNE, cPE, gg) {
                var oRE = _v();
                _(cPE, oRE);
                if (_oz(z, 21, fOE, oNE, gg)) {
                    oRE.wxVkey = 1;
                }
                oRE.wxXCkey = 1;
                return cPE;
            };
            oLE.wxXCkey = 2;
            _2z(z, 19, xME, e, s, gg, oLE, 'customItem', 'index', 'index');
            hCE.wxXCkey = 1;
            hCE.wxXCkey = 3;
            _(o8D, cBE);
            var x9D = _v();
            _(o8D, x9D);
            if (_oz(z, 22, e, s, gg)) {
                x9D.wxVkey = 1;
            }
            var o0D = _v();
            _(o8D, o0D);
            if (_oz(z, 23, e, s, gg)) {
                o0D.wxVkey = 1;
            }
            var fAE = _v();
            _(o8D, fAE);
            if (_oz(z, 24, e, s, gg)) {
                fAE.wxVkey = 1;
                var cSE = _n('t');
                _(fAE, cSE);
            }
            x9D.wxXCkey = 1;
            o0D.wxXCkey = 1;
            fAE.wxXCkey = 1;
            fAE.wxXCkey = 3;
            _(b7D, o8D);
            _(r, b7D);
            var oTE = _mz(z, 'p', ['bind:close', 25, 'show', 1, 'title', 2], [], e, s, gg);
            var lUE = _mz(z, 'scroll-view', ['scrollY', -1, 'class', 28, 'slot', 1], [], e, s, gg);
            var aVE = _n('t');
            _(lUE, aVE);
            _(oTE, lUE);
            _(r, oTE);
            var e6D = _v();
            _(r, e6D);
            if (_oz(z, 30, e, s, gg)) {
                e6D.wxVkey = 1;
                var tWE = _mz(z, 'c', ['bind:close', 31, 'closeType', 1], [], e, s, gg);
                _(e6D, tWE);
            }
            e6D.wxXCkey = 1;
            e6D.wxXCkey = 3;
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
                g = '$gwx3_XC_11';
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
    $gwx3_XC_11();
}
if (__vd_version_info__.delayedGwx) {
    __wxAppCode__['mainAsy/a/b5.wxml'] = [$gwx3_XC_11, './mainAsy/a/b5.wxml'];
} else {
    __wxAppCode__['mainAsy/a/b5.wxml'] = $gwx3_XC_11('./mainAsy/a/b5.wxml');
}
__wxRoute = 'mainAsy/a/b5';
__wxRouteBegin = true;
__wxAppCurrentFile__ = 'mainAsy/a/b5.js';
define(
    'mainAsy/a/b5.js',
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

        var t = require('../../@babel/runtime/w');
        var i = require('../../c');
        var e = {
            url: '/api/ktt_order/business/modify/receiver_address',
            $s: true,
            $c: true,
            noDataLog: true
        };
        var s = '选择省份';
        (0, i.p)({
            p: {
                show: [2, false],
                item: [3, {}]
            },
            componentId: i.al.editAddressDialog,
            d: {
                editAddressWindowVisible: false,
                regionsSelectVisible: false,
                becomeFocus: false,
                addressSelectVisible: false,
                alreadyChooseDistrict: false,
                disabled: false,
                nearbyPOIs: [],
                showLocationAuth: false,
                isNameError: false,
                isMobileError: false,
                isAddressDetailError: false,
                curAddress: {},
                provinces: [],
                cities: [],
                districts: [],
                CUSTOM_TYPE: i.bF,
                districtAddress: {},
                isCustomList: false,
                customList: [],
                showPermissionDialog: false,
                canParseAddress: false,
                addressText: '',
                hasTabBr: false
            },
            addAddressLock: false,
            regionsDatas: null,
            inputData: {},
            curAddress: {},
            hideDistrictLock: false,
            hasLocationAuth: false,
            imprTime: 0,
            lifetimes: {
                attached() {
                    this.addAddressLock = false;
                    this.regionsDatas = null;
                    this.inputData = {};
                    this.s({
                        hasTabBr: i.cZ && (0, i.cZ)()
                    });
                },
                ready() {
                    var { item: t } = this;
                    this.curAddress = this.formatAddress(t);
                    this.s(
                        {
                            isCustomList: !(!t.customList || !t.customList.length),
                            customList: t.customList
                        },
                        () => {
                            if (t.isReceiver) {
                                this.show();
                            }
                        }
                    );
                }
            },
            m: {
                close() {
                    this.t('close');
                },
                ug(t) {
                    if (t.detail.value && t.detail.value.length >= 100) {
                        var e = (0, i.g)(t, 'name');
                        (0, i.h)({
                            title: e + '内容最多填写100字',
                            icon: 'none'
                        });
                    }
                    var s = (0, i.g)(t, 'index');
                    var { customList: r } = this;
                    if (r && r[s]) {
                        r[s].value = t.detail.value;
                    }
                    this.s({
                        customList: r
                    });
                },
                preventTouchMove() {},
                formatAddress: (t) =>
                    t.receiverAddressCityId && t.receiverAddressDistrictId && t.receiverAddressProvinceId
                        ? {
                              address: t.receiverAddressDetail,
                              city: t.receiverAddressCity,
                              cityId: t.receiverAddressCityId,
                              district: t.receiverAddressDistrict,
                              districtId: t.receiverAddressDistrictId,
                              mobile: t.receiverMobile,
                              name: t.receiverName,
                              province: t.receiverAddressProvince,
                              provinceId: t.receiverAddressProvinceId
                          }
                        : null,
                show: (0, i._)(function () {
                    var e = false;
                    var that = this;
                    that.$showLoading({
                        delay: 500
                    });
                    return (0, i.d)(
                        function () {
                            if (!that.regionsDatas) {
                                return (0, i.f)(i.dH.getRegionsData().catch(i.e), function (t) {
                                    if ((t = t || {}).error_msg) {
                                        (0, i.h)({
                                            title: t.error_msg,
                                            icon: 'none'
                                        });
                                    }
                                    that.regionsDatas = i.dH.getRegions();
                                    that.regionsDatas ||
                                        ((0, i.h)({
                                            title: '获取地址失败，请稍后重试',
                                            icon: 'none'
                                        }),
                                        (e = true));
                                });
                            }
                        },
                        function (r) {
                            return e
                                ? r
                                : ((that.hideDistrictLock = false),
                                  that.s({
                                      isNameError: false,
                                      isMobileError: false,
                                      isAddressDetailError: false,
                                      disabled: true,
                                      districtAddress: {},
                                      alreadyChooseDistrict: false,
                                      becomeFocus: false,
                                      curAddress: that.curAddress,
                                      alreadyChooseDistrict: true
                                  }),
                                  (that.inputData = t(
                                      t({}, that.curAddress),
                                      {},
                                      {
                                          alreadyChooseDistrict: true
                                      }
                                  )),
                                  (0, i.f)(
                                      (0, i.bT)('scope.userLocation')
                                          .then(() => true)
                                          .catch(
                                              (t) => (
                                                  that.$errorV2({
                                                      error: t,
                                                      allowLogged: true,
                                                      name: 'get_userLocation_fail',
                                                      errorCode: 17729001
                                                  }),
                                                  false
                                              )
                                          ),
                                      function (t) {
                                          that.hasLocationAuth = t;
                                          that.uj(() => {
                                              that.uh();
                                          });
                                      }
                                  ));
                        }
                    );
                }),
                uh() {
                    var e = {};
                    if (this.curAddress) {
                        e = this.uq('111', {
                            saveIndex: true
                        });
                    }
                    var s = this.uE();
                    var r = this.us();
                    var d = t(
                        t(t(t({}, e), s), r),
                        {},
                        {
                            editAddressWindowVisible: true
                        }
                    );
                    this.s(d);
                    this.addAddressLock = false;
                    this.imprTime = Date.now();
                    (0, i.j)();
                },
                ui() {
                    var { regionsSelectVisible: i } = this;
                    if (!i) {
                        var e = this.uq('111');
                        var s = this.uE();
                        var { updateAddrIndex: r } = e;
                        this.s(
                            t(
                                t(
                                    {
                                        regionsSelectVisible: true,
                                        becomeFocus: false,
                                        addressSelectVisible: false
                                    },
                                    e
                                ),
                                s
                            )
                        );
                        if (r) {
                            var { curAddress: d } = this;
                            setTimeout(() => {
                                this.s({
                                    curAddress: t(t({}, d), r)
                                });
                            }, 300);
                        }
                        this.hideDistrictLock = false;
                    }
                },
                uj(t) {
                    var that = this;
                    if (this.hasLocationAuth) {
                        var { nearbyPOIs: s } = this;
                        s && s.length > 0
                            ? this.ul(t, s)
                            : i.w.getLocation({
                                  complete: (0, i._)(function (s) {
                                      return (0, i.o)(
                                          function () {
                                              var { latitude: r, longitude: d } = s || {};
                                              return (function () {
                                                  if (r && d) {
                                                      var s = {
                                                          lat: r,
                                                          lng: d,
                                                          coord_type: 1
                                                      };
                                                      return (0, i.o)(
                                                          function () {
                                                              return (0, i.f)((0, i.dD)(s), function (i) {
                                                                  that.uk(t, i);
                                                              });
                                                          },
                                                          function (t) {
                                                              throw t;
                                                          }
                                                      );
                                                  }
                                                  if (t && 'function' == typeof t) {
                                                      t();
                                                  }
                                              })();
                                          },
                                          function () {
                                              if (t && 'function' == typeof t) {
                                                  t();
                                              }
                                          }
                                      );
                                  })
                              });
                    } else {
                        if (t && 'function' == typeof t) {
                            t();
                        }
                    }
                },
                uk(t, i) {
                    if (!i || i.length <= 0) {
                        if (t && 'function' == typeof t) {
                            t();
                        }
                    } else {
                        for (var e = [], s = 0; s < i.length; s++) {
                            var r = i[s];
                            r.thumb_address && r.address
                                ? e.push(r)
                                : r.thumb_address && !r.address
                                ? ((r.address = r.thumb_address), e.push(r))
                                : !r.thumb_address && r.address && ((r.thumb_address = r.address), e.push(r));
                        }
                        this.ul(t, e);
                    }
                },
                ul(t, i) {
                    var e = {
                        nearbyPOIs: i
                    };
                    this.s(e);
                    if (t && 'function' == typeof t) {
                        t();
                    }
                },
                um() {
                    this.s(this.uK());
                },
                un(e) {
                    if (e && e.currentTarget && e.currentTarget.dataset) {
                        var s = e.currentTarget.dataset;
                        var { index: r } = s;
                        var { nearbyPOIs: d } = this;
                        var a = d && d[r];
                        if (a) {
                            var { provinceId: n, cityId: c, districtId: o } = this.inputData;
                            (Number(a.province_id) === Number(n) && Number(a.city_id) === Number(c) && Number(a.district_id) === Number(o)) ||
                                (0, i.h)({
                                    title: '省市区信息已同步修改',
                                    icon: 'none'
                                });
                            var u = {
                                provinceId: a.province_id,
                                cityId: a.city_id,
                                districtId: a.district_id,
                                address: a.thumb_address,
                                province: a.province,
                                city: a.city,
                                district: a.district
                            };
                            Object.assign(
                                this.inputData,
                                t(
                                    t({}, u),
                                    {},
                                    {
                                        alreadyChooseDistrict: true
                                    }
                                )
                            );
                            var h = this.uq('111', {
                                saveIndex: true
                            });
                            var l = this.uE();
                            var v = this.uK();
                            this.s(t(t(t({}, h), l), v));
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
                    var { nearbyPOIs: i } = this;
                    if (i && !(i.length <= 0)) {
                        var e = this.uJ();
                        this.s(
                            t(
                                t({}, e),
                                {},
                                {
                                    addressSelectVisible: true,
                                    becomeFocus: false
                                }
                            )
                        );
                    }
                },
                uq(i, e) {
                    if (void 0 === e) {
                        e = {};
                    }
                    var r = '111' === i;
                    var d = i ? i.split('') : [1, 1, 1];
                    var { provinces: a, cities: n, districts: c } = this;
                    var { curAddress: o } = this;
                    var { alreadyChooseDistrict: u, provinceId: h, cityId: l, districtId: v, name: I, mobile: m, address: p } = this.inputData;
                    var { provinceIndex: g, cityIndex: D, districtIndex: b } = o;
                    var { setProvinceIndex: f, setCityIndex: A, setDistrictIndex: y, saveIndex: x } = e;
                    isNaN(f) || (g = f);
                    isNaN(A) || (D = A);
                    isNaN(y) || (b = y);
                    var C = {};
                    if ('1' === String(d[0])) {
                        if (a.length <= 0) {
                            a = [
                                {
                                    regionName: s
                                }
                            ].concat(this.uv(this.regionsDatas));
                        }
                        if (h && r) {
                            g = this.uA(h, a);
                        }
                        C.provinces = a;
                    }
                    if ('1' === String(d[1])) {
                        n = [
                            {
                                regionName: '选择城市'
                            }
                        ];
                        if (this.regionsDatas.length >= g && g >= 1) {
                            var N = this.regionsDatas[g - 1].children;
                            n = n.concat(this.uv(N || []));
                        }
                        if (l && r) {
                            D = this.uA(l, n);
                        }
                        C.cities = n;
                    }
                    if ('1' === String(d[2])) {
                        c = [
                            {
                                regionName: '选择地区'
                            }
                        ];
                        if (this.regionsDatas.length >= g && g >= 1 && D >= 1) {
                            var L = (this.regionsDatas[g - 1].children[D - 1] || {}).children;
                            c = c.concat(this.uv(L || []));
                        }
                        if (v && r) {
                            b = this.uA(v, c);
                        }
                        C.districts = c;
                    }
                    var _ = {
                        provinceIndex: g,
                        cityIndex: D,
                        districtIndex: b
                    };
                    Object.assign(C, {
                        curAddress: t(
                            t(t({}, o), _),
                            {},
                            {
                                name: I,
                                mobile: m,
                                address: p
                            }
                        )
                    });
                    this.s(C);
                    var V = {
                        provinceId: (a[g] || {}).regionId,
                        cityId: (n[D] || {}).regionId,
                        districtId: (c[b] || {}).regionId
                    };
                    if (x) {
                        Object.assign(V, {
                            lastValidProviceIndex: g,
                            lastValidCityIndex: D,
                            lastValidDistrictIndex: b,
                            lastValidProvinceId: V.provinceId,
                            lastValidCityId: V.cityId,
                            lastValidDistrictId: V.districtId
                        });
                    }
                    Object.assign(this.inputData, V);
                    var E = {};
                    var w = this.us();
                    Object.assign(
                        E,
                        t(
                            {
                                alreadyChooseDistrict: u,
                                updateAddrIndex: _
                            },
                            w
                        )
                    );
                    return E;
                },
                ur() {
                    Object.assign(this.inputData, {
                        address: ''
                    });
                    var { name: i, mobile: e, address: s } = this.inputData;
                    var r = this.uE();
                    var { curAddress: d } = this;
                    this.s({
                        disabled: null == r ? void 0 : r.disabled,
                        curAddress: t(
                            t({}, d),
                            {},
                            {
                                address: s,
                                name: i,
                                mobile: e
                            }
                        ),
                        showClearBtn: false,
                        becomeFocus: true
                    });
                },
                us() {
                    var t = {};
                    var { provinces: i, cities: e, districts: s, curAddress: r } = this;
                    var { provinceIndex: d, cityIndex: a, districtIndex: n } = r;
                    if (d > 0 && a > 0 && n > 0) {
                        var c = i[d].regionName;
                        var o = e[a].regionName;
                        var u = s[n].regionName;
                        Object.assign(t, {
                            districtAddress: {
                                provinceName: c,
                                cityName: o,
                                districtName: u,
                                hasSelectedDistrict: true
                            }
                        });
                    } else {
                        Object.assign(t, {
                            districtAddress: {
                                hasSelectedDistrict: false,
                                selectTitle: '请选择所在位置'
                            }
                        });
                    }
                    return t;
                },
                o7() {
                    var i = this.ut();
                    this.s(
                        t(
                            {
                                regionsSelectVisible: false
                            },
                            i
                        )
                    );
                },
                ut() {
                    var {
                        lastValidProviceIndex: i,
                        lastValidCityIndex: e,
                        lastValidDistrictIndex: s,
                        lastValidProvinceId: r,
                        lastValidCityId: d,
                        lastValidDistrictId: a
                    } = this.inputData;
                    var { curAddress: n } = this;
                    var c = {
                        curAddress: t(
                            t({}, n),
                            {},
                            {
                                provinceIndex: i,
                                cityIndex: e,
                                districtIndex: s
                            }
                        )
                    };
                    Object.assign(this.inputData, {
                        provinceId: r,
                        cityId: d,
                        districtId: a
                    });
                    return c;
                },
                uu() {
                    if (this.uN(true)) {
                        var i = this.uI();
                        var e = this.uE();
                        var { districtAddress: s } = i;
                        var { provinceName: r, cityName: d, districtName: a, hasSelectedDistrict: n } = s || {};
                        if (n) {
                            this.inputData = t(
                                t({}, this.inputData),
                                {},
                                {
                                    province: r || this.inputData.province,
                                    city: d || this.inputData.city,
                                    district: a || this.inputData.district
                                }
                            );
                        }
                        this.s(t(t({}, i), e));
                    }
                },
                uv(t) {
                    var i = [];
                    t.forEach((t) => {
                        i.push({
                            regionId: t.id,
                            regionName: t.region_name
                        });
                    });
                    return i;
                },
                uw() {
                    this.uy();
                },
                ux() {
                    uni.openSetting({
                        success: (t) => {
                            if (t && t.authSetting && t.authSetting['scope.userLocation']) {
                                this.hasLocationAuth = true;
                                this.uj(() => {
                                    this.up();
                                });
                            }
                        }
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
                uz(i) {
                    var e = i.currentTarget.id;
                    var s = this.uI();
                    var { isNameError: r } = this;
                    var d = t({}, s);
                    switch (e) {
                        case 'name':
                            if (r) {
                                Object.assign(d, {
                                    isNameError: false
                                });
                            }
                            break;
                        case 'mobile':
                            Object.assign(d, {
                                isMobileError: false
                            });
                            break;
                        case 'addressDetail':
                            Object.assign(d, {
                                isAddressDetailError: false
                            });
                    }
                    this.s(d);
                },
                uA(t, i) {
                    if (null == i) {
                        return -1;
                    }
                    for (var e = 0; e < i.length; ++e) {
                        var s = i[e];
                        if (parseInt(s.regionId, 10) === parseInt(t, 10)) {
                            return e;
                        }
                    }
                    return -1;
                },
                uB(t) {
                    var { value: i } = t.detail;
                    this.inputData.name = i;
                    this.uE(true);
                },
                uC(t) {
                    var { value: i } = t.detail;
                    this.inputData.mobile = i;
                    this.uE(true);
                },
                uD(t) {
                    var { value: i } = t.detail;
                    var e = !!i;
                    this.inputData.address = i;
                    this.s({
                        showClearBtn: e
                    });
                    this.uE(true);
                    this.uG(t);
                },
                handleFocus() {
                    var { curAddress: t } = this;
                    this.s({
                        showClearBtn: !!t.address
                    });
                },
                uE(t) {
                    var { name: i, mobile: e, address: s, alreadyChooseDistrict: r } = this.inputData;
                    var d = !(i && e && s && r);
                    if (t) {
                        this.s({
                            disabled: d
                        });
                    }
                    return {
                        disabled: d
                    };
                },
                uF(t) {
                    this.uG(t);
                },
                uG(t) {
                    var i = t.detail.value;
                    return i && i.length > 100
                        ? (this.s({
                              isAddressDetailError: true
                          }),
                          false)
                        : (this.s({
                              isAddressDetailError: false
                          }),
                          true);
                },
                o8(t) {
                    if (!this.hideDistrictLock) {
                        var i = t.detail.value || [];
                        var e = Number(i[0]);
                        var s = Number(i[1]);
                        var r = Number(i[2]);
                        var { curAddress: d } = this;
                        var { provinceIndex: a, cityIndex: n, districtIndex: c } = d;
                        e !== a
                            ? this.uq('011', {
                                  setProvinceIndex: e,
                                  setCityIndex: 0,
                                  setDistrictIndex: 0
                              })
                            : s !== n
                            ? this.uq('001', {
                                  setProvinceIndex: e,
                                  setCityIndex: s,
                                  setDistrictIndex: 0
                              })
                            : r !== c &&
                              this.uq('000', {
                                  setProvinceIndex: e,
                                  setCityIndex: s,
                                  setDistrictIndex: r
                              });
                    }
                },
                uH() {
                    if (!this.addAddressLock) {
                        var { name: s, mobile: r, address: d, provinceId: a, cityId: n, districtId: c, province: o, city: u, district: h } = this.inputData;
                        var { isCustomList: l, item: v } = this;
                        var { activityNo: I, customList: m, parentOrderSn: p } = v;
                        if (!v.isReceiver || this.verifyAddressInfoValid()) {
                            this.s({
                                becomeFocus: false
                            });
                            var g = {
                                receiverName: s,
                                receiverMobile: r,
                                receiverAddressDetail: d,
                                receiverAddressProvinceId: a,
                                receiverAddressProvince: o,
                                receiverAddressCityId: n,
                                receiverAddressCity: u,
                                receiverAddressDistrictId: c,
                                receiverAddressDistrict: h,
                                activityNo: I,
                                customList: (m || []).filter((t) => t.type !== i.bF.PICTURE),
                                selfDefinedAddress: l,
                                parentOrderSn: p
                            };
                            ((t) => {
                                Object.keys(t).forEach((i) => {
                                    var e = t[i];
                                    if ('string' == typeof e && e) {
                                        t[i] = 'receiverMobile' === i ? e.replace(/\s*/g, '') : e.trim();
                                    }
                                });
                            })(g);
                            (0, i.b)(
                                t(
                                    t({}, e),
                                    {},
                                    {
                                        data: g
                                    }
                                )
                            )
                                .then(() => {
                                    (0, i.h)({
                                        title: '收货信息修改成功',
                                        icon: 'none'
                                    });
                                    setTimeout(() => {
                                        this.t('editSuccess');
                                        this.addAddressLock = true;
                                        this.close();
                                    }, 500);
                                })
                                .catch((t) => {
                                    (0, i.h)({
                                        title: t.errorMsg || '修改失败，请稍后重试',
                                        icon: 'none'
                                    });
                                });
                        }
                    }
                },
                uI(i) {
                    var e = t(t({}, this.uJ()), this.uK());
                    if (i) {
                        this.s(e);
                    }
                    return e;
                },
                uJ() {
                    this.hideDistrictLock = true;
                    var { curAddress: t, regionsSelectVisible: i } = this;
                    if (i) {
                        var { provinceIndex: e, cityIndex: s, districtIndex: r } = t;
                        var { provinceId: d, cityId: a, districtId: n } = this.inputData;
                        var c = {
                            regionsSelectVisible: false
                        };
                        if (e > 0 && s > 0 && r > 0) {
                            Object.assign(this.inputData, {
                                lastValidProviceIndex: e,
                                lastValidCityIndex: s,
                                lastValidDistrictIndex: r,
                                lastValidProvinceId: d,
                                lastValidCityId: a,
                                lastValidDistrictId: n,
                                alreadyChooseDistrict: true
                            });
                            var o = this.us();
                            Object.assign(
                                c,
                                {
                                    alreadyChooseDistrict: true
                                },
                                o
                            );
                        } else {
                            var u = this.ut();
                            Object.assign(c, u);
                        }
                        return c;
                    }
                    return {};
                },
                uK: () => ({
                    addressSelectVisible: false
                }),
                verifyAddressInfoValid() {
                    return this.uL() && this.uM() && this.uN(false);
                },
                uL() {
                    var { name: t } = this.inputData;
                    return !t || t.length <= 0
                        ? ((0, i.h)({
                              title: '收货人的名字不能为空',
                              icon: 'none'
                          }),
                          false)
                        : !(
                              t &&
                              t.length > 20 &&
                              ((0, i.h)({
                                  title: '名字不能超过20个字',
                                  icon: 'none'
                              }),
                              this.s({
                                  isNameError: true
                              }),
                              1)
                          );
                },
                uM() {
                    var { mobile: t } = this.inputData;
                    return !t || t.length <= 0
                        ? ((0, i.h)({
                              title: '收货人的电话不能为空',
                              icon: 'none'
                          }),
                          false)
                        : !!/1\d{10}/.test(t) ||
                              ((0, i.h)({
                                  title: '请输入正确的手机号',
                                  icon: 'none'
                              }),
                              this.s({
                                  isMobileError: true
                              }),
                              false);
                },
                uN(t) {
                    var { provinceId: e, cityId: s, districtId: r, address: d } = this.inputData;
                    if (!e) {
                        (0, i.h)({
                            title: '请先选择省份',
                            icon: 'none'
                        });
                        return false;
                    }
                    if (!s) {
                        (0, i.h)({
                            title: '请先选择城市',
                            icon: 'none'
                        });
                        return false;
                    }
                    if (!r) {
                        (0, i.h)({
                            title: '请选择地区',
                            icon: 'none'
                        });
                        return false;
                    }
                    if (!t) {
                        if (d.length <= 0) {
                            (0, i.h)({
                                title: '详细地址不能为空',
                                icon: 'none'
                            });
                            return false;
                        }
                        if (d.match(/\uD83C[\uDF00-\uDFFF]|\uD83D[\uDC00-\uDE4F]/g)) {
                            (0, i.h)({
                                title: '详细地址中不能包含表情符',
                                icon: 'none'
                            });
                            return false;
                        }
                        if (d && d.length > 100) {
                            (0, i.h)({
                                title: '地址填写过长',
                                icon: 'none'
                            });
                            this.s({
                                isAddressDetailError: true
                            });
                            return false;
                        }
                        if (/^[0-9]*$/.test(d)) {
                            (0, i.h)({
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
                updateCurAddress(i) {
                    var { curAddress: e } = this;
                    if (e && e.addressId) {
                        i.addressId = e.addressId;
                    }
                    this.s({
                        curAddress: i,
                        alreadyChooseDistrict: true
                    });
                    this.inputData = t(
                        t({}, i),
                        {},
                        {
                            alreadyChooseDistrict: true
                        }
                    );
                    var s = {};
                    if (i) {
                        s = this.uq('111', {
                            saveIndex: true
                        });
                    }
                    var r = this.uE(true);
                    var d = this.us();
                    var a = t(
                        t(t(t({}, s), r), d),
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
                parseAddressText: (0, i._)(function () {
                    var that = this;
                    var { addressText: e } = that;
                    if (e) {
                        return (0, i.G)(
                            (0, i.o)(
                                function () {
                                    return (0, i.f)(i.dH.analyzeAddress(e), function (i) {
                                        if (i) {
                                            that.$showToast({
                                                title: '地址识别成功'
                                            });
                                            that.updateCurAddress(i);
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
                }),
                uP(t) {
                    var { value: i } = t.detail;
                    this.s({
                        addressText: i
                    });
                },
                uQ() {
                    this.s({
                        addressText: '',
                        canParseAddress: false
                    });
                },
                uR: (0, i._)(function () {
                    var that = this;
                    return (0, i.f)(i.w.getClipboardData().catch(i.e), function (i) {
                        if (null == i ? void 0 : i.data) {
                            that.s({
                                addressText: null == i ? void 0 : i.data
                            });
                            that.parseAddressText();
                        }
                        that.s({
                            canParseAddress: true
                        });
                    });
                }),
                uS: (0, i._)(function (t) {
                    var that = this;
                    var s = Number(t.currentTarget.dataset.pcode);
                    return (0, i.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gateway/user/setting/common/c_modify',
                                data: {
                                    clipboard_read_state: s
                                }
                            })
                            .catch(i.e),
                        function () {
                            that.uO();
                            return (0, i.D)(function () {
                                if (1 === s || 2 === s) {
                                    return (0, i.a8)(that.uR());
                                }
                            });
                        }
                    );
                }),
                uT: (0, i._)(function () {
                    var that = this;
                    return (0, i.f)(
                        that
                            .$baseRequest({
                                url: '/api/ktt_gateway/user/setting/clipboard_read_state/query',
                                data: {}
                            })
                            .catch(() => ({
                                clipboard_read_state: 0
                            })),
                        function (e) {
                            var s = (0, i.k)(e, 'result.clipboard_read_state') || 0;
                            2 === Number(s)
                                ? that.uR()
                                : that.s({
                                      showPermissionDialog: true
                                  });
                        }
                    );
                })
            },
            move() {}
        });
    },
    {
        isPage: false,
        isComponent: true,
        currentFile: 'mainAsy/a/b5.js'
    }
);
require('./mainAsy/a/b5.js');
