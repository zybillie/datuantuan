<template>
    <view>
        <p @close="afe" :show="editAddressWindowVisible" :title="windowTitle">
            <v class="xc" slot="body">
                <scroll-view scrollY class="scroll-container">
                    <v class="xd">
                        <v class="yp">
                            <a src="wx/898c" vClass="yq"></a>
                            <v class="yr" v-if="!canParseAddress">
                                <button @tap="uT" class="yt">粘贴并识别</button>
                                <text class="gr">按示例复制地址后点此按钮, 将自动填充以下信息</text>
                            </v>
                            <v class="ys" v-if="canParseAddress">
                                <textarea
                                    disableDefaultPadding
                                    @blur="uP"
                                    @focus="handleFocus"
                                    class="yu"
                                    cursorSpacing="40"
                                    placeholder="粘贴地址信息，自动识别拆分姓名，电话和地址"
                                    :value="addressText"
                                ></textarea>
                                <v class="yv">
                                    <v @tap.native="uQ" class="btn">清除</v>
                                    <v @tap.native="parseAddressText" class="btn yw">识别</v>
                                </v>
                            </v>
                        </v>
                        <v class="y1"></v>
                        <v class="xe">
                            <v class="xf">收货人</v>
                            <v class="xg">
                                <input
                                    @focus="handleFocus"
                                    @input="uB"
                                    :class="isNameError ? 'xh' : ''"
                                    cursorSpacing="0"
                                    id="name"
                                    placeholder="输入收货人姓名"
                                    placeholderStyle="color:#9C9C9C;"
                                    :value="curAddress.name"
                                />
                            </v>
                        </v>
                        <v class="xe">
                            <v class="xf">联系电话</v>
                            <v class="xg">
                                <input
                                    @focus="handleFocus"
                                    @input="uC"
                                    :class="isMobileError ? 'xh' : ''"
                                    cursorSpacing="0"
                                    id="mobile"
                                    placeholder="输入联系电话"
                                    placeholderStyle="color:#9C9C9C;"
                                    type="number"
                                    :value="curAddress.mobile"
                                />
                            </v>
                        </v>
                        <v class="xe xi">
                            <v class="xf">省市区</v>
                            <v class="xg">
                                <v @tap.native.stop.prevent="ui" class="xj">
                                    <v class="xk">
                                        <block v-if="districtAddress.hasSelectedDistrict">
                                            <v :class="alreadyChooseDistrict ? '' : 'xb'">
                                                <text :class="!curAddress.isProviceValid ? 'xm' : ''">{{ districtAddress.provinceName }}</text>
                                                <text :class="'xl ' + (!curAddress.isCityValid ? 'xm' : '')">{{ districtAddress.cityName }}</text>
                                                <text class="xl">{{ districtAddress.districtName }}</text>
                                            </v>
                                            <v class="xn" v-if="!curAddress.isValid">行政区划有变动，需更新地址信息</v>
                                        </block>
                                        <v class="xb" v-else>{{ districtAddress.selectTitle }}</v>
                                    </v>
                                    <v class="ev"></v>
                                </v>
                            </v>
                        </v>
                        <v class="xe xo">
                            <v class="xf">详细地址</v>
                            <v class="xg">
                                <v class="xp">
                                    <v class="xq">
                                        <textarea
                                            autoHeight
                                            disableDefaultPadding
                                            fixed
                                            @blur="uF"
                                            @focus="handleFocus"
                                            @input="uD"
                                            :class="isAddressDetailError ? 'xh' : ''"
                                            cursorSpacing="126"
                                            :disabled="showLocationAuth"
                                            id="addressDetail"
                                            placeholder="请输入详细地址"
                                            placeholderStyle="color:#9C9C9C;"
                                            :value="curAddress.address"
                                        ></textarea>
                                    </v>
                                    <v class="xr">
                                        <v class="xs">
                                            <v @tap.native.stop.prevent="ur" class="xt" v-if="!isDetailEmpty && isDetailFocus"></v>
                                        </v>
                                        <v @tap.native.stop.prevent="uo" class="xu">
                                            <v class="xv"></v>
                                            <v class="xw">定位</v>
                                        </v>
                                    </v>
                                </v>
                            </v>
                        </v>
                    </v>
                </scroll-view>
                <v class="fe">
                    <v @tap.native.stop.prevent="uH($event, { imprTime })" class="x4" :data-impr-time="imprTime">{{ btnText }}</v>
                    <t></t>
                </v>
            </v>
        </p>
        <v :class="'x5 ' + (regionsSelectVisible && editAddressWindowVisible ? 'h4' : '')">
            <v :class="'x6 ' + (regionsSelectVisible && editAddressWindowVisible ? 'yf' : 'yg')">
                <v class="yc">
                    <v @tap.native.stop.prevent="o7" class="yd">取消</v>
                    <v @tap.native.stop.prevent="uu" class="ye">确认</v>
                </v>
                <picker-view @change="o8" class="x7" indicatorStyle="height: 38px;" :value="[curAddress.provinceIndex, curAddress.cityIndex, curAddress.districtIndex]">
                    <picker-view-column>
                        <v style="line-height: 38px; text-align: center" v-for="(item, index) in provinces" :key="index">{{ item.regionName }}</v>
                    </picker-view-column>
                    <picker-view-column>
                        <v style="line-height: 38px; text-align: center" v-for="(item, index) in cities" :key="index">{{ item.regionName }}</v>
                    </picker-view-column>
                    <picker-view-column>
                        <v style="line-height: 38px; text-align: center" v-for="(item, index) in districts" :key="index">{{ item.regionName }}</v>
                    </picker-view-column>
                </picker-view>
            </v>
        </v>
        <p @close="um" :show="addressSelectVisible && editAddressWindowVisible" title="请选择位置">
            <scroll-view scrollY class="x_" slot="body">
                <v @tap.native.stop.prevent="un($event, { index })" class="yb" :data-index="index" v-for="(item, index) in nearbyPOIs" :key="index">
                    <v class="x-">{{ item.thumb_address }}</v>

                    <v class="ya">{{ item.address }}</v>
                </v>
                <t></t>
            </scroll-view>
        </p>
        <v @touchmove.native.stop.prevent="preventTouchMove" :class="'yh ' + (showLocationAuth ? 'yi' : 'yj')">
            <v class="yk">
                <v class="t">定位服务未开启，请在设置中开启“定位服务”</v>
                <v class="z">
                    <v @tap.native.stop.prevent="uw" class="yl ym">暂不</v>
                    <v @tap.native.stop.prevent="ux" class="yl yn">去设置</v>
                </v>
            </v>
        </v>
        <c @close="uO" closeType="inner" v-if="showPermissionDialog">
            <v class="yx">
                <text class="t">请允许系统获取剪贴板内容</text>
                <text class="jz">用于智能识别并自动填充地址信息</text>
                <button @tap="uS" class="yy" data-pcode="2">始终允许</button>
                <button @tap="uS" class="yz" data-pcode="1">仅本次允许</button>
                <text @tap="uS" class="y0" data-pcode="0">不允许</text>
            </v>
        </c>
    </view>
</template>

<script>
import __wtu_imp_i from '../../e/cl/b';
import p from '../../e/b7/c';
import __wtu_imp_t from '../../e/b4/a/a';
import __wtu_imp_c from '../../e/b4/e/a';
import __wtu_imp_a from '../../e/bv/e';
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
                        r.thumb_address && !r.address ? ((r.address = r.thumb_address), i.push(r)) : !r.thumb_address && r.address && ((r.thumb_address = r.address), i.push(r));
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
            var { lastValidProviceIndex: t, lastValidCityIndex: i, lastValidDistrictIndex: e, lastValidProvinceId: r, lastValidCityId: a, lastValidDistrictId: d } = this.inputData;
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
</script>
<style>
button,
button::after {
    border: none;
    border-radius: 0;
}
.xb {
    color: #9c9c9c;
}
.xc {
    background-color: #ededed;
    width: 100%;
}
.scroll-container {
    max-height: calc(80vh - 108rpx - 138rpx);
}
.xd {
    background-color: #fff;
    color: #151516;
    font-size: 0;
    line-height: 1;
    width: 100%;
}
.xd .xe {
    align-items: center;
    display: flex;
    overflow: hidden;
    padding: 26rpx 32rpx;
    position: relative;
    white-space: nowrap;
    width: 100%;
}
.xd .xe:after {
    background-color: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    height: 1px;
    left: 32rpx;
    position: absolute;
    right: 0;
}
.xd .xe:last-of-type::after {
    opacity: 0;
}
.xd .xe .xf {
    color: #151516;
    flex-shrink: 0;
    font-size: 30rpx;
    line-height: 42rpx;
    width: 160rpx;
}
.xd .xe .xg {
    flex-grow: 1;
    overflow: hidden;
}
.xd .xe .xg input {
    color: #58595b;
    display: block;
    font-size: 30rpx;
    line-height: 42rpx;
    width: 100%;
}
.xd .xe .xg .xh {
    color: red;
}
.xd .xe.xi {
    align-items: flex-start;
    display: flex;
}
.xd .xe.xi .xg .xj {
    display: flex;
    width: 100%;
}
.xd .xe.xi .xg .xj .xk {
    color: #58595b;
    flex-grow: 1;
    font-size: 30rpx;
    line-height: 42rpx;
}
.xd .xe.xi .xg .xj .xk .xl {
    margin-left: 20rpx;
}
.xd .xe.xi .xg .xj .xk .xm {
    color: #ff6722;
}
.xd .xe.xi .xg .xj .xk .xn {
    color: #ff6722;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 16rpx;
}
.xd .xe.xi .xg .xj .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 42rpx;
    width: 24rpx;
}
.xd .xe.xo {
    align-items: flex-start;
    display: flex;
    padding: 32rpx;
}
.xd .xe.xo .xg .xp {
    display: flex;
    width: 100%;
}
.xd .xe.xo .xg .xp .xq {
    flex-grow: 1;
    overflow: hidden;
}
.xd .xe.xo .xg .xp .xq,
.xd .xe.xo .xg .xp .xq textarea {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    min-height: 90rpx;
}
.xd .xe.xo .xg .xp .xq textarea {
    display: block;
    height: auto;
    margin-top: 4rpx;
    width: 100%;
}
.xd .xe.xo .xg .xp .xr {
    display: flex;
    flex-shrink: 0;
    margin-left: 20rpx;
}
.xd .xe.xo .xg .xp .xr .xs {
    border-radius: 100%;
    height: 36rpx;
    margin-top: 8rpx;
    text-align: center;
    width: 36rpx;
}
.xd .xe.xo .xg .xp .xr .xs .xt {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ffa0.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    position: relative;
    width: 32rpx;
}
.xd .xe.xo .xg .xp .xr .xs .xt:after {
    bottom: -8rpx;
    content: '';
    left: -15rpx;
    position: absolute;
    right: -15rpx;
    top: -8rpx;
}
.xd .xe.xo .xg .xp .xr .xu {
    align-items: center;
    display: flex;
    flex-direction: column;
    margin-left: 30rpx;
    margin-top: 6rpx;
    position: relative;
}
.xd .xe.xo .xg .xp .xr .xu .xv {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9c58.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 48rpx;
}
.xd .xe.xo .xg .xp .xr .xu .xw {
    color: #58595b;
    font-size: 24rpx;
    line-height: 34rpx;
}
.xd .xe.xo .xg .xp .xr .xu:after {
    bottom: -6rpx;
    content: '';
    left: -15rpx;
    position: absolute;
    right: -15rpx;
    top: -6rpx;
}
.fe {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
    width: 100%;
    z-index: 10000;
}
.fe .x4 {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 100%;
}
.x5 {
    background-color: initial;
    height: 100vh;
    left: 0;
    position: fixed;
    top: 0;
    transform: translateY(100%);
    width: 100%;
}
.x5,
.x5.h4 {
    z-index: 9999;
}
.x5.h4 {
    background-color: rgba(0, 0, 0, 0.5);
    transform: translateY(0);
}
.x6 {
    background-color: #fff;
    bottom: -350px;
    position: fixed;
    width: 100%;
    z-index: 9999;
}
.x7 {
    height: 190px;
}
.x7,
.x_ {
    font-size: 34rpx;
    width: 100%;
}
.x_ {
    background-color: #fff;
    max-height: 80vh;
}
.x- {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
    line-height: 46rpx;
}
.x-,
.ya {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ya {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 40rpx;
}
.yb {
    border-bottom: 1px solid #ececec;
    margin-left: 32rpx;
    padding: 24rpx 32rpx 26rpx 0;
    position: relative;
}
.yc {
    background-color: #f5f5f5;
    overflow: hidden;
    width: 100%;
}
.yc .yd {
    color: #999;
    float: left;
}
.yc .yd,
.yc .ye {
    font-size: 16px;
    padding: 17px 27px;
}
.yc .ye {
    color: #09bb07;
    float: right;
}
.yf {
    bottom: 0 !important;
}
.yg {
    bottom: -100vh !important;
}
.yh {
    height: 100vh;
    position: fixed;
    top: 100vh;
    transition: top 0.3s ease-in-out;
    width: 100%;
    z-index: 9999;
}
.yi {
    top: 0;
}
.yj {
    top: 100vh;
}
.yk {
    background-color: #fff;
    border-top-left-radius: 14rpx;
    border-top-right-radius: 14rpx;
    bottom: 0;
    height: 544rpx;
    padding: 82rpx 40rpx 0;
    position: absolute;
    width: 100%;
}
.yk .t {
    color: #141415;
    font-size: 42rpx;
    line-height: 70rpx;
    padding: 0 35rpx;
    text-align: center;
}
.yk .z {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 110rpx;
}
.yk .yl {
    border-radius: 8rpx;
    font-size: 34rpx;
    line-height: 88rpx;
    text-align: center;
    width: 320rpx;
}
.yk .ym {
    background-color: #ececec;
    color: #07ae56;
}
.yk .yn {
    background-color: #05c160;
    color: #fff;
}
.yp {
    margin-bottom: 30rpx;
    margin-left: auto;
    margin-right: auto;
    padding-top: 30rpx;
    width: 686rpx;
}
.yp .yq {
    height: 70rpx;
    width: 100%;
}
.yp .yr,
.yp .ys {
    background: #f7f7f7;
    border-radius: 0 0 4px 4px;
    height: 226rpx;
    width: 100%;
}
.yp .yr {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
}
.yp .yr .yt {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 26rpx;
    height: 60rpx;
    margin-bottom: 20rpx;
}
.yp .yr .gr {
    color: #9c9c9c;
    font-size: 26rpx;
}
.yp .ys .yu {
    color: #58595b;
    font-size: 26rpx;
    height: 152rpx;
    line-height: 38rpx;
    padding: 20rpx;
    width: 100%;
}
.yp .ys .yv {
    justify-content: flex-end;
    margin-right: 24rpx;
}
.yp .ys .yv,
.yp .ys .yv .btn {
    align-items: center;
    display: flex;
}
.yp .ys .yv .btn {
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    line-height: 1;
    min-width: 100rpx;
    padding: 0 12rpx;
}
.yp .ys .yv .btn:not(:last-child) {
    margin-right: 24rpx;
}
.yp .ys .yv .btn.yw {
    border: 1px solid rgba(7, 193, 96, 0.5);
    color: #07c160;
}
.yx {
    align-items: center;
    background-color: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    padding-bottom: 48rpx;
    padding-top: 48rpx;
    width: 580rpx;
}
.yx .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    margin-bottom: 10rpx;
}
.yx .jz {
    color: #58595b;
    font-size: 30rpx;
}
.yx .yy,
.yx .yz {
    border-radius: 8rpx;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 500rpx;
}
.yx .yy {
    background: #07c160;
    color: #fff;
    margin-top: 30rpx;
}
.yx .yy,
.yx .yz {
    margin-bottom: 30rpx;
}
.yx .yz {
    background-color: #fff;
    border: 1px solid rgba(7, 193, 96, 0.5);
    color: #07c160;
}
.yx .y0 {
    color: #9c9c9c;
    font-size: 30rpx;
}
.y1 {
    background: #f5f5f5;
    height: 24rpx;
    width: 100vw;
}
</style>
