<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="'选择' + (isCommunityActivity ? '服务小区' : '自提点')"></el>
            <v class="a68">
                <v class="aea">
                    <eg @onSearch="handleSearch" :placeholder="'搜索' + (isCommunityActivity ? '服务小区' : '自提点') + '名称'" placeholderStyle="color: #9C9C9C"></eg>
                </v>
                <v @tap.native="wD" class="g5j" :style="'top: ' + navBarHeight + 'px'" v-if="!hasLocation">
                    距离推荐需要您授权位置信息
                    <v class="g5k">去授权</v>
                </v>
                <v class="a_3" v-if="addresses.length">
                    <vj
                        @onLoadData="ZZ"
                        @onSelectChange="changeSelect"
                        :canEdit="false"
                        :hasMore="hasMore"
                        :hideAddressDetail="isCommunityActivity"
                        :list="addresses"
                        :selectAddress="selectAddress"
                        :topList="searchKey ? [] : topList"
                    ></vj>
                </v>
            </v>
            <v class="tt" v-if="!loading && !addresses.length">
                <bw hintText="暂无搜索结果" type="search"></bw>
            </v>
            <t></t>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var t = require('../../../@babel/runtime/a');
var a = require('../../../c');
var i = require('../../$/jk');
var o = require('../../c');
var n = {
    key: 'ALL',
    name: '全部'
};
var r = {
    key: 0,
    name: '未分类'
};
var { navBarHeight: s } = (0, a.H)();
var c = (e) => (!e || e > 100000 ? '' : e < 1000 ? '距你' + e + 'm' : '距你' + (e / 1000).toFixed(1) + 'km');
(0, a.f_)({
    pageProperties: o.a0,
    data: {
        addresses: [],
        topList: [],
        hasMore: true,
        selectAddress: {},
        collectionActivityNo: '',
        navBarHeight: s,
        lastSelectedAddress: null,
        hasLocation: true,
        categories: [
            {
                categoryId: n.key,
                categoryName: n.name
            }
        ],
        searchKey: '',
        activeCategoryKey: n.key,
        addressMap: {},
        showCategoryTab: false,
        loading: true,
        isDisplayEntry: false,
        isCommunityActivity: false
    },
    initProperties: {
        prePageSelectSiteNo: '',
        pageNumber: 1,
        categoryName: '',
        locationId: null,
        location: {}
    },
    methods: {
        onSignIn() {
            var { collection_activity_no: e = '', is_community_activity: t } = this.$query;
            this.s({
                collectionActivityNo: e,
                isCommunityActivity: !!t
            });
            this.ZW();
            this.tryGetLocation().then(() => {
                this.ZX();
                this.Z1();
            });
        },
        onUnload() {
            this.$eventChannel.cancel(292);
        },
        ZW() {
            this.prePageSelectSiteNo = '';
            this.$eventChannel.on(292, (e) => {
                var { siteNo: a } = e;
                this.prePageSelectSiteNo = a;
                if (a) {
                    this.s({
                        selectAddress: t({}, a, true)
                    });
                }
            });
        },
        ZX: (0, a._)(function () {
            this.pageNumber = 1;
            return (0, a.a8)(this.ZZ());
        }),
        getAllData: function (e) {
            var that = this;
            return (0, a.f)(
                (0, a.o)(
                    function () {
                        return (0, a.f)(that.ZZ(), function (i) {
                            return i.length <= 0 ? e : ((e = e.concat(i)), (0, a.f)(that.getAllData(e)));
                        });
                    },
                    function () {
                        return e;
                    }
                )
            );
        },
        ZY: (0, a._)(function (e) {
            if (void 0 === e) {
                e = false;
            }
            var that = this;
            var {
                addresses: i = [],
                categories: o = [
                    {
                        categoryId: n.key,
                        categoryName: n.name
                    }
                ],
                typeNumber: s = 0
            } = {};
            that.$showLoading();
            that.s({
                loading: true
            });
            return (0, a.f)(that.getAllData(i), function (a) {
                i = a;
                that.s({
                    loading: false
                });
                that.$hideLoading();
                var n = {};
                i.forEach((t) => {
                    var { categoryId: a = r.key, categoryName: i = r.name } = t;
                    n[i]
                        ? n[i].push(t)
                        : ((n[i] = [t]),
                          e &&
                              (o.push({
                                  categoryId: a,
                                  categoryName: i
                              }),
                              s++));
                });
                var c = {
                    addressMap: n
                };
                if (e) {
                    var d = o.findIndex((e) => e.categoryName === r.name);
                    if (d > -1 && d < o.length) {
                        o = o.concat(o.splice(d, 1));
                    }
                    c.categories = o;
                    c.showCategoryTab = s > 2;
                }
                that.s(c);
                that.Z0();
            });
        }),
        ZZ: (0, a._)(function () {
            var that = this;
            var { collectionActivityNo: o, searchKey: n } = that;
            that.s({
                loading: true
            });
            return (0, a.f)(
                that.$baseRequest(
                    e(
                        e({}, i.g),
                        {},
                        {
                            data: {
                                collectionActivityNo: o,
                                pageSize: 20,
                                pageNo: that.pageNumber++,
                                keyword: n || '',
                                locationId: that.locationId || null
                            }
                        }
                    )
                ),
                function (a) {
                    var i = (a && a.result) || {};
                    that.s({
                        isDisplayEntry: i.isDisplayEntry
                    });
                    var o = (i.addressInfoList || []).map((t) =>
                        t.distance
                            ? e(
                                  e({}, t),
                                  {},
                                  {
                                      distanceStr: c(t.distance)
                                  }
                              )
                            : t
                    );
                    if (o.length) {
                        var n = 2 === that.pageNumber ? o : that.addresses.concat(o);
                        that.s({
                            addresses: n,
                            hasMore: true
                        });
                    } else {
                        that.s({
                            hasMore: false
                        });
                    }
                    that.s({
                        loading: false
                    });
                    return o;
                }
            );
        }),
        Z0() {
            var { addressMap: e, showCategoryTab: t } = this;
            this.categoryName && this.categoryName !== n.name && t
                ? this.s({
                      addresses: e[this.categoryName] || []
                  })
                : this.s({
                      addresses: Object.values(e).reduce((e, t) => e.concat(t), [])
                  });
        },
        changeSelect: (0, a._)(function (e) {
            var that = this;
            var o = (0, a.g)(e, 'value');
            var { collectionActivityNo: n } = that;
            if (n && o) {
                that.s({
                    selectAddress: t({}, o, true)
                });
                return (0, a.f)(
                    a.w
                        .setStorage({
                            key: '20',
                            data: JSON.stringify([o])
                        })
                        .catch(a.e),
                    function () {
                        that.$eventChannel.emitPromise(
                            293,
                            {
                                siteNo: o
                            },
                            false
                        );
                        (0, a.dy)();
                    }
                );
            }
        }),
        tryGetLocation: (0, a._)(function () {
            var that = this;
            return (0, a.f)((0, a.eU)('scope.userLocation'), function (t) {
                return (0, a.d)(
                    function () {
                        if (void 0 === t) {
                            return (0, a.a8)(
                                that.$showModal({
                                    content: '快团团申请获得你的位置授权，以便推荐给你小区附近的团购',
                                    showCancel: false
                                })
                            );
                        }
                    },
                    function () {
                        var i;
                        var o;
                        return (0, a.d)(
                            function () {
                                if (false !== t) {
                                    return (0, a.f)(a.w.getLocation({}).catch(a.e), function (e) {
                                        o = e;
                                        return (0, a.D)(function () {
                                            if ((null == o ? void 0 : o.latitude) && (null == o ? void 0 : o.longitude)) {
                                                if (void 0 === t) {
                                                    (0, a.g7)();
                                                }
                                                return (0, a.f)(
                                                    (0, a.eV)({
                                                        lat: null == o ? void 0 : o.latitude,
                                                        lng: null == o ? void 0 : o.longitude,
                                                        coord_type: 1
                                                    }).catch(a.e),
                                                    function (e) {
                                                        i = e;
                                                    }
                                                );
                                            }
                                        });
                                    });
                                }
                            },
                            function () {
                                that.locationId = i || null;
                                that.s({
                                    hasLocation: !!(null == o ? void 0 : o.latitude) && !!(null == o ? void 0 : o.longitude)
                                });
                            }
                        );
                    }
                );
            });
        }),
        wD() {
            var that = this;
            this.$addNextShowCallback(
                (0, a._)(function () {
                    that.$showLoading();
                    return (0, a.f)(that.tryGetLocation(), function () {
                        return (0, a.f)(Promise.all([that.ZX(), that.Z1()]), function () {
                            that.$hideLoading();
                        });
                    });
                })
            );
            uni.openSetting();
        },
        Z1: (0, a._)(function () {
            var t;
            var that = this;
            var { collectionActivityNo: o } = that;
            return (0, a.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_gateway/activity/site/query_for_create_order/top',
                        $s: true,
                        $c: true,
                        data: {
                            selectedSiteNo: that.prePageSelectSiteNo,
                            collectionActivityNo: o,
                            locationId: that.locationId || null
                        }
                    })
                    .catch(a.e),
                function (a) {
                    if (a && a.result) {
                        that.s({
                            topList:
                                null === (t = a.result.topAddressInfoList) || void 0 === t
                                    ? void 0
                                    : t
                                          .map((t) =>
                                              e(
                                                  e({}, t),
                                                  {},
                                                  {
                                                      order: t.siteNo === that.prePageSelectSiteNo ? 0 : t.isLastTimeUsed ? 1 : 2,
                                                      distanceStr: c(t.distance)
                                                  }
                                              )
                                          )
                                          .sort((e, t) => e.order - t.order)
                        });
                    }
                }
            );
        }),
        Z2(e) {
            var { tab: t = {} } = (0, a.g)(e);
            this.categoryName = t.categoryName;
            this.s({
                activeCategoryKey: t.categoryId
            });
            this.Z0();
        },
        handleSearch(e) {
            var { value: t } = (0, a.g)(e);
            if (t !== this.searchKey) {
                this.s(
                    {
                        addresses: [],
                        hasMore: true,
                        searchKey: t
                    },
                    () => {
                        this.ZX();
                    }
                );
            }
        }
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.tt {
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
page {
    background: #f5f5f5;
}
.aea + .a_3 {
    border-top: 1px solid #f5f5f5;
}
.a68 {
    position: relative;
}
.a68 .g5j {
    align-items: center;
    background-color: #fff9e4;
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    justify-content: space-between;
    left: 0;
    padding: 0 24rpx;
    position: -webkit-sticky;
    position: sticky;
    top: 0;
    width: 100%;
    z-index: 99;
}
.a68 .g5j .g5k {
    color: #9c9c9c;
}
.a68 .a_3 {
    overflow: hidden;
}
</style>
