<template>
    <view>
        <p slow @close="close" :show="show" title="修改订单信息">
            <v slot="body">
                <scroll-view scrollY class="a_c">
                    <v class="xc" v-if="item.isReceiver">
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
                            <input
                                alwaysEmbed
                                @focus="uz"
                                @input="uB"
                                :class="isNameError ? ' xh a_h' : 'a_h'"
                                cursorSpacing="50"
                                id="name"
                                name="inputName"
                                placeholder="请输入收货人姓名"
                                placeholderStyle="color:#9C9C9C;font-size:30rpx;line-height:36rpx"
                                type="text"
                                :value="curAddress.name"
                            />
                        </v>
                        <v class="xe">
                            <v class="xf">联系电话</v>
                            <input
                                alwaysEmbed
                                @focus="uz"
                                @input="uC"
                                :class="isMobileError ? ' xh a_i' : 'a_i'"
                                cursorSpacing="50"
                                id="mobile"
                                name="inputMobile"
                                placeholder="请输入联系电话"
                                placeholderStyle="color:#9C9C9C;font-size:30rpx;line-height:36rpx"
                                type="number"
                                :value="curAddress.mobile"
                            />
                        </v>
                        <v class="xe">
                            <v class="xf">省市区</v>
                            <v class="a_e">
                                <v @tap.native.stop.prevent="ui" class="xj">
                                    <v :class="alreadyChooseDistrict ? 'xk' : ' xk a_j'">
                                        <v v-if="districtAddress.hasSelectedDistrict">
                                            <text>{{ districtAddress.provinceName }}</text>
                                            <text class="xl">{{ districtAddress.cityName }}</text>
                                            <text class="xl">{{ districtAddress.districtName }}</text>
                                        </v>
                                        <v v-else>
                                            <text class="a_f">{{ districtAddress.selectTitle }}</text>
                                        </v>
                                    </v>
                                    <a src="wx/73b1" vClass="a_1"></a>
                                </v>
                            </v>
                        </v>
                        <v class="xe xo">
                            <v class="xf">详细地址</v>
                            <v class="xg">
                                <v class="xp">
                                    <textarea
                                        autoHeight
                                        disableDefaultPadding
                                        @blur="uF"
                                        @focus="handleFocus"
                                        @input="uD"
                                        cursorSpacing="138"
                                        id="addressDetail"
                                        placeholder="请输入详细地址"
                                        placeholderStyle="color:#9C9C9C;"
                                        :value="curAddress.address"
                                    ></textarea>
                                    <v class="xr">
                                        <v class="xs" v-if="showClearBtn">
                                            <v @tap.native.stop.prevent="ur" class="xt"></v>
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
                    <v class="a_v" v-if="customItem.type !== CUSTOM_TYPE.PICTURE" v-for="(customItem, index) in item.customList" :key="index">
                        <v class="a_w">{{ customItem.name }}</v>

                        <v class="custom-info-item">
                            <input
                                alwaysEmbed
                                @input="ug"
                                class="mz"
                                cursorSpacing="50"
                                :data-index="index"
                                :data-name="customItem.name"
                                maxlength="99"
                                placeholder="请输入内容"
                                placeholderStyle="color: #9c9c9c;"
                                :type="item.type === CUSTOM_TYPE.PHONE ? 'number' : 'text'"
                                :value="customItem.value"
                            />
                        </v>
                    </v>
                </scroll-view>
                <v class="x6" v-if="regionsSelectVisible && editAddressWindowVisible">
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
                <v @touchmove.native.stop.prevent="preventTouchMove" class="yh" v-if="showLocationAuth">
                    <v class="yk">
                        <v class="t">定位服务未开启，请在设置中开启“定位服务”</v>
                        <v class="z">
                            <v @tap.native.stop.prevent="uw" class="yl ym">暂不</v>
                            <v @tap.native.stop.prevent="ux" class="yl yn">去设置</v>
                        </v>
                    </v>
                </v>
                <v :class="regionsSelectVisible ? 'a_z' : ''"></v>
                <v class="s-">
                    <v class="pg">
                        <v @tap.native.stop.prevent="close($event, { imprTime })" class="a_t" :data-impr-time="imprTime">取消</v>
                        <v @tap.native.stop.prevent="uH($event, { imprTime })" class="a_s" :data-impr-time="imprTime">保存</v>
                    </v>
                    <t v-if="!hasTabBr"></t>
                </v>
            </v>
        </p>
        <p @close="um" :show="addressSelectVisible && editAddressWindowVisible" title="请选择位置">
            <scroll-view scrollY class="x_" slot="body">
                <v @tap.native.stop.prevent="un($event, { index })" class="yb" :data-index="index" v-for="(item, index) in nearbyPOIs" :key="index">
                    <v class="x-">{{ item.thumb_address }}</v>

                    <v class="ya">{{ item.address }}</v>
                </v>
                <t></t>
            </scroll-view>
        </p>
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
import p from '../../e/b7/c';
import __wtu_imp_t from '../../e/b4/a/a';
import __wtu_imp_c from '../../e/b4/e/a';
import __wtu_imp_a from '../../e/bv/e';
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
            var { lastValidProviceIndex: i, lastValidCityIndex: e, lastValidDistrictIndex: s, lastValidProvinceId: r, lastValidCityId: d, lastValidDistrictId: a } = this.inputData;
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
</script>
<style>
button,
button::after {
    border: none;
    border-radius: 0;
}
.a_c {
    background-color: #fff;
    max-height: 50vh;
    width: 100%;
}
.xc {
    background: #fff;
    color: #151516;
    font-size: 0;
    line-height: 1;
    margin-bottom: 24rpx;
    text-align: center;
}
.xe {
    align-items: center;
    display: flex;
    font-size: 30rpx;
    overflow: hidden;
    padding: 26rpx 32rpx;
    position: relative;
    text-align: left;
    white-space: nowrap;
    width: 100%;
}
.xe:after {
    background-color: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    height: 1px;
    left: 32rpx;
    position: absolute;
    right: 0;
}
.xe:last-of-type::after {
    opacity: 0;
}
.xf {
    color: #151516;
    flex-shrink: 0;
    font-size: 30rpx;
    line-height: 42rpx;
    width: 160rpx;
}
.a_e {
    color: #58595b;
    flex-grow: 1;
}
.a_e,
.xj {
    height: 36rpx;
    line-height: 36rpx;
    position: relative;
}
.xj {
    align-items: center;
    display: flex;
    font-size: 30rpx;
    justify-content: space-between;
    overflow: hidden;
    text-align: left;
    width: 100%;
}
.xj .a_f {
    color: #9c9c9c;
}
.xj .xl {
    margin-left: 20rpx;
}
.a_h,
.a_i {
    color: #58595b;
    flex-grow: 1;
    font-size: 30rpx;
    height: 36rpx;
    line-height: 36rpx;
    overflow: visible;
    padding: 0;
    position: relative;
}
.xk {
    text-overflow: ellipsis;
}
.a_j {
    color: grey;
}
.xh {
    color: red;
}
.s- {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.pg {
    align-items: center;
    display: flex;
    flex-direction: row;
    justify-content: space-between;
    padding: 24rpx;
    width: 100%;
}
button::after {
    border: none;
    border-radius: 0;
}
.a_s,
.a_t {
    font-size: 34rpx;
    text-align: center;
    width: 340rpx;
}
.a_s,
.a_t {
    border-radius: 8rpx;
}
.a_s {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
    height: 90rpx;
    line-height: 90rpx;
}
.a_t {
    border: 1px solid var(--theme-color-green, #07c160);
    color: var(--theme-color-green, #07c160);
    height: 88rpx;
    line-height: 88rpx;
}
.a_t,
.x6 {
    background-color: #fff;
}
.x6 {
    bottom: 0 !important;
    position: fixed;
    transition: bottom 0.15s ease-in-out 0.15s;
    width: 100%;
    z-index: 10001;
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
.yh {
    height: 100vh;
    position: fixed;
    top: 0;
    transition: top 0.3s ease-in-out;
    z-index: 1000;
}
.yh,
.yk {
    width: 100%;
}
.yk {
    background-color: #fff;
    border-top-left-radius: 14rpx;
    border-top-right-radius: 14rpx;
    bottom: 0;
    height: 544rpx;
    padding: 82rpx 40rpx 0;
    position: absolute;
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
.a_v {
    background: #fff;
    border-bottom: 1rpx solid rgba(0, 0, 0, 0.05);
    color: #151516;
    font-size: 0;
    line-height: 1;
    padding: 30rpx 32rpx;
    text-align: center;
    text-align: left;
}
.a_v:last-of-type {
    border: none;
}
.custom-info-item {
    align-items: center;
    background-color: #f8f8f8;
    border-radius: 4rpx;
    display: flex;
    height: 92rpx;
    justify-content: flex-start;
    margin-top: 16rpx;
    padding: 0 24rpx;
}
.custom-info-item .mz {
    color: #151516;
    font-size: 28rpx;
    width: 100%;
}
.a_w {
    font-size: 30rpx;
    line-height: 32rpx;
}
.a_z {
    background-color: rgba(0, 0, 0, 0.5);
    height: 100vh;
    left: 0;
    position: fixed;
    top: 0;
    transition: all 0.2s ease-in-out;
    width: 100vw;
    z-index: 10000;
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
.yp .ys {
    text-align: left;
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
.xo {
    align-items: flex-start;
    display: flex;
    padding: 32rpx;
}
.xo .xg {
    flex: 1;
}
.xo .xg .xp {
    display: flex;
    width: 100%;
}
.xo .xg .xp textarea {
    color: #58595b;
    font-size: 30rpx;
    margin-top: 4rpx;
    white-space: pre-line;
    width: 100%;
}
.xo .xg .xp .xr {
    display: flex;
    flex-shrink: 0;
    margin-left: 20rpx;
}
.xo .xg .xp .xr .xs {
    border-radius: 100%;
    height: 36rpx;
    margin-top: 8rpx;
    text-align: center;
    width: 36rpx;
}
.xo .xg .xp .xr .xs .xt {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ffa0.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    position: relative;
    width: 32rpx;
}
.xo .xg .xp .xr .xs .xt:after {
    bottom: -8rpx;
    content: '';
    left: -15rpx;
    position: absolute;
    right: -15rpx;
    top: -8rpx;
}
.xo .xg .xp .xr .xu {
    align-items: center;
    display: flex;
    flex-direction: column;
    margin-left: 30rpx;
    margin-top: 6rpx;
    position: relative;
}
.xo .xg .xp .xr .xu .xv {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9c58.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 48rpx;
}
.xo .xg .xp .xr .xu .xw {
    color: #58595b;
    font-size: 24rpx;
    line-height: 34rpx;
}
.xo .xg .xp .xr .xu:after {
    bottom: -6rpx;
    content: '';
    left: -15rpx;
    position: absolute;
    right: -15rpx;
    top: -6rpx;
}
.a_1 {
    height: 32rpx;
    width: 20rpx;
}
</style>
