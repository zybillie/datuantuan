<template>
    <view>
        <r style="display: contents">
            <el usePlace title="选择小区"></el>
            <v @tap.native="showDistrictSelector" class="dwy">
                <v class="dwz">
                    <v @tap.native.stop.prevent="showCitySelector" class="df3">{{ cityName }}</v>
                    <v :class="'ev ' + (showSelectCity ? '' : 'ae2')"></v>
                    <v>{{ currentDistrict.region_name }}</v>
                    <v class="ev" v-if="currentDistrict.region_name"></v>
                </v>
            </v>
            <e
                longObserver
                useNew
                @onEnter="handleCloseAdd($event, { path: 'showAdd' })"
                @onLeave="handleShowAdd($event, { path: 'showAdd' })"
                data-path="showAdd"
                intersectionRatio="0.1"
            >
                <v class="t7">
                    <eg @onSearch="handKeyWordSearch" exClsSearchClass="dw0" placeholder="搜索小区名称" placeholderStyle="color: #9C9C9C" :searchValue="keyWord"></eg>
                </v>
            </e>
            <v class="dwx" :style="'top: ' + kttHeader.navBarHeightRpx + 'rpx;'" v-if="showAdd">
                <v @tap.native="handleAddCommunity" class="ve dww">没有我的小区？点击手动添加小区</v>
            </v>
            <v class="dw1">
                <s @loadMore="loadMore" :hasMore="hasMore" :loading="loading" noMoreText="" :rootMargin="200">
                    <v @tap.native="handleSelect($event, { idx: index })" class="dw2" :data-idx="index" v-for="(item, index) in list" :key="index">
                        <v class="b9a">
                            <v class="j2">{{ item.communityName }}</v>
                            <v class="ah-">{{ item.shippingAddress }}</v>
                        </v>

                        <v class="ev"></v>
                    </v>
                </s>
            </v>
            <block v-if="!loading && !hasMore">
                <v @tap.native="handleAddCommunity" class="dw4 dww" v-if="!list.length">没有我的小区？点击手动添加小区</v>
                <v @tap.native="handleAddCommunity" class="dw3 dww" v-else-if="!showAdd">没有我的小区？点击手动添加小区</v>
            </block>
            <!-- parse <include src="../../$/s.wxml"></include> -->
            <block>
                <d2
                    @close="handleOperatePanelClose($event, { type: operatePanelType })"
                    @onValueChange="handleOperateChange($event, { type: operatePanelType })"
                    :data-type="operatePanelType"
                    :disableScroll="operatePanelDisableScroll"
                    :itemsClass="'__' + itemsClass"
                    :operatePanelTheme="operatePanelTheme"
                    :options="operatePanelOptions"
                    :show="showOperatePanel"
                    :showCancel="operatePanelShowCancel"
                    :showGrayBottomLine="!!operatePanelTitle"
                    :showSelectIcon="operatePanelSelectIcon"
                    :title="operatePanelTitle"
                    :value="operatePanelValue"
                ></d2>
            </block>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var i = require('../../$/a5');
var a = require('../../$/f');
var r = require('../../c');
class s extends e.B {
    constructor(e) {
        if (void 0 === e) {
            e = {};
        }
        super({
            requestConfig: t(
                {
                    url: '/api/ktt_gateway/activity/site/ext/biz/comm_list/get',
                    $s: true,
                    $c: true,
                    data: {
                        device_type: 1
                    }
                },
                e
            ),
            pageSizeKey: 'size',
            pageSize: 100,
            key: 'communityName',
            name: 'SiteExtBizCommModel'
        });
    }
    formatData(t) {
        var e;
        this.hasMore = false;
        return (null === (e = t.result) || void 0 === e ? void 0 : e.communityInfoVolist) || [];
    }
}
var o = '上海市';
(0, i.p)({
    pageProperties: r.aV,
    mixins: [a.a, e.gf],
    locationModel: null,
    data: {
        keyWord: '',
        locationId: '',
        locationDistrictName: '',
        showSelectCity: false,
        list: [],
        loading: false,
        cityVolist: [
            {
                cityName: o
            }
        ],
        districtList: [],
        cityName: o,
        currentDistrict: {
            district_id: 0,
            region_name: ''
        },
        hasMore: false,
        showAdd: false
    },
    onLoad: (0, e._)(function () {
        var that = this;
        return (0, e.f)(Promise.all([that.getLocation().catch(e.e), e.dH.getRegionsData().catch(e.e)]), function () {
            var { locationId: e } = that;
            that.getCityList(e).catch(() => {
                that.chooseDistrict();
            });
        });
    }),
    getCityList(t) {
        return this.$baseRequest({
            url: '/api/ktt_gateway/activity/site/city_list/get',
            $c: true,
            $s: true,
            data: {
                locationId: t
            }
        }).then((t) => {
            var {
                result: { cityVolist: e, currentCityName: i, currentDistrictName: a = '' }
            } = t;
            this.setData({
                cityVolist: e,
                showSelectCity: e.length > 1,
                locationDistrictName: a
            });
            i ? this.chooseDistrict(i, a) : this.chooseDistrict();
        });
    },
    getLocation: (0, e._)(function () {
        var that = this;
        return (0, e.f)((0, e.eU)('scope.userLocation'), function (i) {
            return (0, e.d)(
                function () {
                    if (void 0 === i) {
                        return (0, e.a8)(
                            that.$showModal({
                                content: '快团团申请获得你的位置授权，以便推荐附近的小区',
                                showCancel: false
                            })
                        );
                    }
                },
                function () {
                    if (false !== i) {
                        return e.w
                            .getLocation({
                                type: 'wgs84'
                            })
                            .then((i) => {
                                var { latitude: a, longitude: r } = i;
                                if (a && r) {
                                    return (0, e.eV)({
                                        lat: a,
                                        lng: r,
                                        coord_type: 1
                                    }).then(
                                        (e) => (
                                            that.setData({
                                                locationId: e
                                            }),
                                            e
                                        )
                                    );
                                }
                            });
                    }
                    throw new Error('no permission');
                }
            );
        });
    }),
    chooseDistrict: (0, e._)(function (i, a) {
        var that = this;
        var s = i || (0, e.k)(that, 'cityVolist[0].cityName') || o;
        return (0, e.f)(that.getRegions(s), function (e) {
            var i = (e = e || []).filter((t) => t.region_name === a)[0] || e[0];
            if (i) {
                that.setData({
                    cityName: s,
                    districtList: e,
                    currentDistrict: t(
                        t({}, i),
                        {},
                        {
                            district_id: i.id
                        }
                    )
                });
                that.search();
            }
            return false;
        });
    }),
    getRegions: (0, e._)(function (t) {
        return (0, e.f)(e.dH.getRegionsData().catch(e.e), function () {
            var i = e.dH.getRegions();
            if (i) {
                try {
                    return i.reduce((t, e) => t.concat(e.children), []).filter((e) => e.region_name === t)[0].children;
                } catch (t) {
                    console.log('CatchClause', t);
                    console.log('CatchClause', t);
                }
            }
        });
    }),
    search() {
        var t = this.getModel(true);
        if (t) {
            var { currentDistrict: e, locationDistrictName: i, locationId: a, keyWord: r } = this;
            t.reset();
            t.updateRequestParams({
                data: {
                    key_word: r,
                    device_type: 1,
                    district_id: '',
                    locationId: ''
                }
            });
            if (e.district_id) {
                t.updateRequestParams({
                    data: {
                        district_id: e.district_id
                    }
                });
            }
            if (a && e.region_name === i) {
                t.updateRequestParams({
                    data: {
                        locationId: a
                    }
                });
            }
            this.loadMore();
        }
    },
    getModel(t) {
        if (void 0 === t) {
            t = false;
        }
        (this.locationModel && !t) || (this.locationModel && this.locationModel.abort(), (this.locationModel = new s()));
        return this.locationModel;
    },
    loadMore() {
        this.getModel()
            .getNextPage()
            .then((t) => {
                var { list: e = [], abort: i } = t;
                i ||
                    this.setData({
                        hasMore: false,
                        list: e
                    });
            });
    },
    handleSelect(t) {
        var { idx: i } = (0, e.g)(t);
        var { currentDistrict: a } = this;
        var { need_back: r } = this.$query;
        e.J.trigger(38, {
            communityInfo: this.list[i],
            currentDistrict: a
        });
        r
            ? (0, e.dy)()
            : (0, e.dz)({
                  url: e.L.addMentionAddress,
                  params: {
                      sub_activity_type: e.S.COMMUNITY_PUBLIC
                  }
              });
    },
    handKeyWordSearch(t) {
        var { value: i } = (0, e.g)(t);
        this.setData({
            keyWord: i
        });
        this.search();
    },
    handleOperateChange(t) {
        var { type: i, value: a, option: r } = (0, e.g)(t);
        if ('district' === i) {
            this.setData({
                currentDistrict: {
                    district_id: r.id,
                    region_name: a
                }
            });
            this.search();
        } else {
            var s = r.title;
            this.setData({
                cityName: s
            });
            this.getRegions(s).then((t) => {
                if (t) {
                    this.setData({
                        districtList: t
                    });
                    this.showDistrictSelector();
                }
            });
        }
    },
    showCitySelector() {
        var { cityVolist: e } = this;
        if (e.length > 1) {
            this.handleShowOperatePanel({
                title: '选择城市',
                showCancel: false,
                showSelectIcon: true,
                operatePanelDisableScroll: false,
                itemsClass: 'district-select-container',
                options: e.map((e) =>
                    t(
                        t({}, e),
                        {},
                        {
                            color: '#151516',
                            title: e.cityName,
                            key: e.cityName,
                            height: 112,
                            paddingLeft: 32,
                            justifyContent: 'space-between'
                        }
                    )
                )
            });
        }
    },
    showDistrictSelector() {
        var { districtList: e, currentDistrict: i } = this;
        this.handleShowOperatePanel({
            title: '选择区',
            showCancel: false,
            showSelectIcon: true,
            operatePanelDisableScroll: false,
            itemsClass: 'district-select-container',
            value: i.region_name,
            type: 'district',
            options: e.map((e) =>
                t(
                    t({}, e),
                    {},
                    {
                        color: '#151516',
                        title: e.region_name,
                        key: e.region_name,
                        height: 112,
                        paddingLeft: 32,
                        justifyContent: 'space-between'
                    }
                )
            )
        });
    },
    handleShowAdd() {
        this.setData({
            showAdd: true
        });
    },
    handleCloseAdd() {
        this.setData({
            showAdd: false
        });
    },
    handleAddCommunity: (0, e._)(function () {
        return (0, e.f)((0, r.ag)().catch(e.e), function (t) {
            if (t) {
                e.J.trigger(38, {
                    newCommunityInfo: t
                });
                (0, e.dz)({
                    url: e.L.addMentionAddress,
                    params: {
                        sub_activity_type: e.S.COMMUNITY_PUBLIC
                    }
                });
            }
        });
    })
});
</script>
<style>
.ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    flex-shrink: 0;
    height: 24rpx;
    margin: 0 6rpx 0 2rpx;
    width: 24rpx;
}
.ev.ae2 {
    opacity: 0;
}
.dww {
    color: var(--theme-color-green, #07c160);
    font-size: 26rpx;
    text-align: center;
}
.dwx {
    height: 0;
    position: -webkit-sticky;
    position: sticky;
}
.dwx .ve {
    box-shadow: 0 2rpx 16rpx 0 rgba(0, 0, 0, 0.12);
    height: 96rpx;
    line-height: 96rpx;
}
.dwx .ve,
.dwy {
    background-color: #fff;
}
.dwy {
    padding: 0 32rpx;
}
.dwy .dwz {
    align-items: center;
    color: #58595b;
    display: flex;
    height: 76rpx;
}
.dwy .df3 {
    color: #151516;
    font-weight: 700;
}
.__district-select-container {
    height: 800rpx;
    overflow: auto;
}
.t7 {
    background-color: #fff;
}
.t7 .dw0 {
    padding: 2rpx 32rpx 8rpx;
}
.dw1 {
    background-color: #fff;
}
.dw2 {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    font-size: 30rpx;
    justify-content: space-between;
    line-height: 1;
    padding: 32rpx;
}
.dw2:first-child {
    border: none;
}
.dw2 .b9a {
    flex: 1;
    width: 100rpx;
}
.dw2 .ah- {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 16rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.dw3 {
    margin-top: 32rpx;
}
.dw4 {
    margin-top: 416rpx;
}
</style>
