<template>
    <view>
        <v @touchmove.native.stop.prevent="disableScroll" class="b0c">
            <e longObserver @onEnter="Mb" @onLeave="Ma" :rootTop="-kttHeader.navBarHeightRpx + rootTopDiff"></e>
            <v :class="'eet ' + (showDistrictSelect ? 'gzd' : '')" :style="subTabList.length > 1 ? 'padding-bottom: 24rpx' : ''">
                <v @tap.native="ui" :class="'axq ' + (districtId ? 'gze' : '')" v-if="showDistrictSelect">
                    {{ locationText }}
                    <a src="wx/2c4f" :vClass="'c9o ' + (regionsSelectVisible ? 'zt' : '')"></a>
                </v>
                <do enableFlex scrollWithAnimation scrollXAnchor :reCalcDomInfoTrigger="reCalcDomInfoTrigger" style="flex: 1; width: 1px" wrapStyle="height: 60rpx;">
                    <v style="width: 32rpx" v-if="!showDistrictSelect"></v>
                    <kt :key="index" v-for="(item, index) in fmtTabs">
                        <v
                            @tap.native="changeTab($event, { idx: index, tagId: 'tab' + item.categoryId })"
                            :class="'__tab-item ' + (selectIdx === index ? 'h7' : '')"
                            :data-idx="index"
                            :id="'tab' + item.categoryId"
                        >
                            <a :src="selectIdx === index ? item.iconForSelectedStatus : item.iconForUnSelectedStatus" vClass="gp" v-if="item.iconForSelectedStatus"></a>
                            {{ item.categoryName }}
                        </v>
                    </kt>
                </do>
            </v>
            <v class="a9_" v-if="subTabList.length > 1 && !isHelpSeller">
                <v @tap.native="YI($event, { idx: index })" :class="'a9- ' + (subTabIdx === index ? 'lz' : '')" :data-idx="index" v-for="(item, index) in subTabList" :key="index">
                    {{ item.tabName }}
                </v>
            </v>
            <v class="city-select-region" v-if="regionsSelectVisible">
                <scroll-view scrollY class="gzf" :scrollIntoView="activeScrollViewEleId">
                    <v class="d6h">
                        <v
                            @tap.native="YG($event, { info: item, tagId: 'region_' + item.id })"
                            :class="'gzg ' + (districtId === item.id ? 'lz' : '')"
                            :data-info="item"
                            :id="'region_' + item.id"
                            v-for="(item, index) in districts"
                            :key="index"
                        >
                            {{ item.region_name }}
                        </v>
                    </v>
                </scroll-view>
            </v>
        </v>
    </view>
</template>

<script>
import kt from '../../$/mx';
import __wtu_imp_e from '../../../e/b1/b';
import __wtu_imp_a from '../../../e/bv/e';
var t = require('../../../@babel/runtime/w');
var i = require('../../../c');
var a = require('../../c');
var e = require('../../$/ke');
var n = '全城';
var o = 25;
var r = 321;
(0, i.p)({
    b: [i.Z],
    p: {
        isHelpSeller: [2, false],
        rootTopDiff: [1, 0],
        showDistrictSelect: [2, true]
    },
    d: {
        fmtTabs: [],
        selectIdx: 0,
        curAddress: {},
        provinces: [],
        cities: [],
        districts: [],
        regionsSelectVisible: false,
        locationText: n,
        cityId: '',
        reCalcDomInfoTrigger: false,
        sticky: false,
        subTabIdx: 0,
        districtId: '',
        cityName: '上海市',
        subTabList: [],
        activeScrollViewEleId: ''
    },
    regionsDatas: [],
    hideDistrictLock: false,
    inputData: {},
    positionCityId: r,
    positionLocationId: '',
    needShowBg: false,
    lifetimes: {
        detached() {
            i.J.cancel(341);
        }
    },
    m: {
        initData: (0, i._)(function () {
            var t;
            var that = this;
            that.inputData = {};
            return (0, i.f)(Promise.all([that.YF(), that.YE()]), function () {
                return (0, i.f)(that.YH(), function () {
                    return (0, i.f)(
                        i.dH.getRegionsData().catch((t) => {
                            that.$error({
                                e: t,
                                msg: 'initStatus getRegionsData fail'
                            });
                        }),
                        function () {
                            that.regionsDatas = i.dH.getRegions();
                            that.regionsDatas ||
                                that.$showToast({
                                    title: '获取地址失败，请稍后重试',
                                    icon: 'none'
                                });
                            var { cityId: e, cityName: n, subTabList: o, subTabIdx: r } = that;
                            that.t('loadWithParams', {
                                cityId: e,
                                isInit: true,
                                locationId: that.positionLocationId,
                                positionCityId: that.positionCityId,
                                categoryTabId: (null === (t = o[r]) || void 0 === t ? void 0 : t.tabId) || ''
                            });
                            that.t('onLocationCity', {
                                cityName: n,
                                locationCityId: e,
                                locationCityName: n
                            });
                            that.s({
                                districts: that.YL(e)
                            });
                            that.YJ();
                        }
                    );
                });
            });
        }),
        YD: (0, i._)(function () {
            return (0, i.f)((0, e.q)().catch(i.e), function (t) {
                var { result: i = {} } = t || {};
                var { cityName: a = '', hasResult: e, provinceId: n = '', cityId: o = '' } = i;
                if (e) {
                    return {
                        cityName: a,
                        cityId: +o,
                        provinceId: +n
                    };
                }
            });
        }),
        YE: (0, i._)(function () {
            var that = this;
            return (0, i.f)((0, i.eU)('scope.userLocation'), function (a) {
                var e;
                var n;
                var c = '上海市';
                var s = r;
                var d = o;
                return (0, i.d)(
                    function () {
                        return false !== a
                            ? (0, i.f)(i.w.getLocation({}).catch(i.e), function (a) {
                                  e = a;
                                  var { latitude: u, longitude: l } = e || {};
                                  return (0, i.D)(function () {
                                      return void 0 !== u && void 0 !== l
                                          ? (0, i.f)(
                                                (0, i.eV)({
                                                    lat: u,
                                                    lng: l,
                                                    coord_type: 1
                                                }).catch(i.e),
                                                function (t) {
                                                    n = t || '';
                                                    return (0, i.f)((0, i.jL)(n).catch(i.e), function (t) {
                                                        var { city: i = '', cityId: a = r, provinceId: e = o } = t || {};
                                                        c = i;
                                                        s = a;
                                                        d = e;
                                                    });
                                                }
                                            )
                                          : (0, i.f)(that.YD(), function (t) {
                                                if (t) {
                                                    var { cityName: i, cityId: a, provinceId: e } = t;
                                                    c = i;
                                                    s = a;
                                                    d = e;
                                                }
                                            });
                                  });
                              })
                            : (0, i.f)(that.YD(), function (t) {
                                  if (t) {
                                      var { cityName: i, cityId: a, provinceId: e } = t;
                                      c = i;
                                      s = a;
                                      d = e;
                                  }
                              });
                    },
                    function () {
                        that.inputData.cityId = s + '';
                        that.inputData.lastValidCityId = s + '';
                        that.inputData.provinceId = d + '';
                        that.inputData.lastValidProvinceId = d + '';
                        var i = s || r;
                        that.positionCityId = i;
                        that.positionLocationId = n || '';
                        that.s(
                            {
                                cityId: i,
                                cityName: c
                            },
                            () => {
                                that.s({
                                    reCalcDomInfoTrigger: !that.reCalcDomInfoTrigger
                                });
                            }
                        );
                    }
                );
            });
        }),
        YF: (0, i._)(function () {
            var that = this;
            return (0, i.f)(that.$baseRequest(t({}, a.q)).catch(i.e), function (t) {
                var { result: { categoryList: i = [] } = {}, success: a } = t || {};
                if (a) {
                    i.unshift({
                        categoryId: 0,
                        categoryName: '全部'
                    });
                    that.s({
                        fmtTabs: i
                    });
                }
            });
        }),
        changeTab: (0, i._)(function (t) {
            var a;
            var that = this;
            var { idx: n } = (0, i.g)(t);
            var { fmtTabs: o } = that;
            var r = o[n];
            that.s({
                selectIdx: n
            });
            return (0, i.f)(that.YM(), function () {
                return (0, i.f)(that.YH(), function () {
                    var { subTabList: t, subTabIdx: i } = that;
                    that.t('loadWithParams', {
                        categoryId: r.categoryId,
                        categoryTabId: (null === (a = t[i]) || void 0 === a ? void 0 : a.tabId) || ''
                    });
                    that.$click({
                        page_el_sn: 7661451
                    });
                });
            });
        }),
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
        ui: (0, i._)(function () {
            var that = this;
            var { sticky: a } = that;
            return (0, i.d)(
                function () {
                    if (!a) {
                        that.needShowBg = true;
                        return (0, i.a8)(that.YM());
                    }
                    that.toggleRegionSelectVisible();
                    that.t('onToggleBackground');
                },
                function () {
                    that.$click({
                        page_el_sn: 7661450
                    });
                }
            );
        }),
        uK: () => ({
            addressSelectVisible: false
        }),
        Ma: (0, i._)(function () {
            var that = this;
            that.s({
                sticky: true
            });
            that.t('onStickyChange', {
                sticky: true
            });
            return (0, i.D)(function () {
                if (that.needShowBg) {
                    return (0, i.f)(that.toggleRegionSelectVisible(), function () {
                        that.t('onToggleBackground');
                        that.needShowBg = false;
                    });
                }
            });
        }),
        Mb() {
            this.s({
                sticky: false
            });
            this.t('onStickyChange', {
                sticky: false
            });
        },
        disableScroll() {},
        toggleRegionSelectVisible: (0, i._)(function () {
            return (0, i.a8)(
                this.$setDataAsync({
                    regionsSelectVisible: !this.regionsSelectVisible
                })
            );
        }),
        YG: (0, i._)(function (t) {
            var a;
            var that = this;
            var { info: n } = (0, i.g)(t);
            var { region_name: o, id: r } = n;
            var c = (o || '').length;
            that.s({
                locationText: c > 3 ? o.slice(0, 3) + '...' : o,
                districtId: r,
                activeScrollViewEleId: 'region_' + r
            });
            return (0, i.f)(that.YH(), function () {
                var { subTabList: t, subTabIdx: i } = that;
                that.t('loadWithParams', {
                    districtId: r,
                    categoryTabId: (null === (a = t[i]) || void 0 === a ? void 0 : a.tabId) || ''
                });
                that.toggleRegionSelectVisible();
                that.t('onToggleBackground');
            });
        }),
        YH: (0, i._)(function () {
            var t;
            var that = this;
            var { fmtTabs: e, selectIdx: n, cityId: o } = that;
            return (0, i.o)(
                function () {
                    var r = null === (t = e[n]) || void 0 === t ? void 0 : t.categoryId;
                    if (r && o) {
                        return (0, i.f)(
                            that.$baseRequest({
                                url: '/api/ktt_local_service/local_service_query/query_category_tab_list',
                                $c: true,
                                $s: true,
                                $e: true,
                                data: {
                                    cityId: o,
                                    categoryId: r
                                }
                            }),
                            function (t) {
                                if (t.result) {
                                    var { tabList: i } = t.result;
                                    that.s({
                                        subTabList: i,
                                        subTabIdx: 0
                                    });
                                }
                            }
                        );
                    }
                },
                function () {
                    that.s({
                        subTabIdx: 0,
                        subTabList: []
                    });
                    console.log('err');
                }
            );
        }),
        YI: (0, i._)(function (t) {
            var a;
            var that = this;
            var { idx: n } = (0, i.g)(t);
            that.s({
                subTabIdx: n
            });
            return (0, i.f)(that.YM(), function () {
                var { subTabList: t } = that;
                that.t('loadSubTab', {
                    categoryTabId: (null === (a = t[n]) || void 0 === a ? void 0 : a.tabId) || ''
                });
            });
        }),
        YJ() {
            i.J.listen(341, (t) => {
                this.YK(t);
            });
        },
        YK: (0, i._)(function (t) {
            var a;
            var { name: e, regionId: o } = t;
            var that = this;
            var c = that.YL(o);
            that.s({
                cityId: o,
                districts: c,
                locationText: n
            });
            return (0, i.f)(that.YH(), function () {
                var { subTabList: t, subTabIdx: i } = that;
                that.t('onLocationCity', {
                    cityName: e
                });
                that.t('loadWithParams', {
                    cityId: o,
                    categoryTabId: (null === (a = t[i]) || void 0 === a ? void 0 : a.tabId) || '',
                    districtId: ''
                });
            });
        }),
        YL(t) {
            var i = [
                {
                    id: '',
                    region_name: n,
                    children: []
                }
            ];
            (this.regionsDatas || []).forEach((a) => {
                var { children: e } = a;
                (e || []).forEach((a) => {
                    var { id: e, children: n } = a;
                    if (e === t) {
                        i = i.concat(n);
                    }
                });
            });
            return i;
        },
        YM: (0, i._)(function () {
            var that = this;
            return (0, i.D)(function () {
                if (!that.sticky) {
                    return (0, i.a8)(
                        (0, i.gi)(null, '#__tabs-wrap', {
                            skipNavBar: true
                        })
                    );
                }
            });
        }),
        checkHasNextSubTab() {
            var t;
            var { subTabIdx: i, subTabList: a } = this;
            var e = null == a ? void 0 : a.length;
            if (e > 1 && i < e) {
                var n = a[i + 1];
                if (n) {
                    var { tabId: o } = n;
                    t = o;
                }
            }
            return t;
        },
        checkValidSubTabList(t) {
            var { subTabList: i } = this;
            var a = (i || []).filter((i) => !t.includes(i.tabId));
            this.s({
                subTabList: a
            });
        }
    }
});
</script>
<style>
.eet {
    display: flex;
    line-height: 1;
    padding: 32rpx 0;
    position: relative;
    z-index: 3;
}
.eet.gzd {
    padding-left: 24rpx;
}
.eet .axq {
    align-items: center;
    color: #151516;
    display: flex;
    flex-shrink: 0;
    font-size: 28rpx;
    margin-right: 12rpx;
    padding-right: 20rpx;
    white-space: nowrap;
}
.eet .axq.gze {
    color: #ff6722;
}
.eet .axq .c9o {
    height: 10rpx;
    margin-left: 8rpx;
    width: 18rpx;
}
.eet .axq .c9o.zt {
    transform: rotate(180deg);
}
.eet .__tab-item {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 4px;
    display: flex;
    font-size: 28rpx;
    font-weight: 700;
    height: 60rpx;
    justify-content: center;
    margin-right: 16rpx;
    padding: 16rpx 24rpx;
    white-space: nowrap;
}
.eet .__tab-item.h7 {
    background-color: rgba(255, 103, 34, 0.12);
    color: #ff6722;
}
.eet .__tab-item .gp {
    height: 36rpx;
    margin-right: 6rpx;
    width: 36rpx;
}
.gzf {
    max-height: 860rpx;
    position: relative;
    z-index: 3;
}
.gzf .gzg {
    align-items: center;
    display: flex;
    font-size: 28rpx;
    height: 92rpx;
    line-height: 1;
    padding-left: 24rpx;
}
.gzf .gzg.lz {
    color: #ff6722;
}
.a9_ {
    align-items: center;
    display: inline-flex;
    margin-bottom: 24rpx;
    padding: 0 24rpx;
}
.a9_ .a9- {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 28rpx;
    color: #151516;
    font-size: 24rpx;
    line-height: 1;
    margin-right: 16rpx;
    padding: 12rpx 24rpx;
}
.a9_ .a9-.lz {
    background-color: rgba(255, 103, 34, 0.12);
    color: #ff6722;
}
.a9_ .a9-:last-child {
    margin-right: 0;
}
</style>
