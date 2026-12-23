<template>
    <view>
        <r style="display: contents">
            <v :class="'be5 ' + (isSelectView ? 'f8b' : '')">
                <el usePlace :title="isSelectView ? '选择门店' : '适用门店'"></el>
                <v class="g7_" v-if="!isSelectView && storeNum > 0">共{{ storeNum }}家门店</v>
                <s
                    @loadMore="tryGetLocationList"
                    :hasMore="hasMore"
                    :loadMoreError="loadMoreError"
                    :loading="loading"
                    noMoreBgColor="transparent"
                    noMoreText=""
                    :rootMargin="300"
                    :styles="listStyle"
                    v-if="locationList.length > 0"
                >
                    <v class="g0i">
                        <block v-for="(item, index) in locationList" :key="index">
                            <v @tap.native="handleSelectStore($event, { storeInfo: item })" class="g7-" :data-store-info="item" v-if="isSelectView">
                                <v class="gy9">
                                    <v class="t">{{ item.storeName }}</v>
                                    <v class="axm">
                                        <block v-if="item.distanceDesc">
                                            距你
                                            <v class="axo">{{ item.distanceDesc }}</v>
                                            <v class="axp"></v>
                                        </block>
                                        <text>{{ item.provinceName + item.cityName + item.districtName + item.shippingAddress }}</text>
                                    </v>
                                </v>
                                <v class="g8a">
                                    <v class="bnh" v-if="item.storeNo === selectedStoreNo"></v>
                                </v>
                            </v>

                            <v class="axl" v-else>
                                <v class="b6">
                                    <v class="t">{{ item.storeName }}</v>
                                    <v class="axm">
                                        <block v-if="item.distanceDesc">
                                            距你
                                            <v class="axo">{{ item.distanceDesc }}</v>
                                            <v class="axp"></v>
                                        </block>
                                        <text>{{ item.provinceName + item.cityName + item.districtName + item.shippingAddress }}</text>
                                    </v>
                                </v>
                                <v class="axq">
                                    <v @tap.native="callMember($event, { item })" class="axu" :data-item="item">
                                        <v class="ak_"></v>
                                        <v class="axv">电话</v>
                                    </v>
                                </v>
                            </v>
                        </block>
                    </v>
                </s>
                <v class="tt" v-else-if="firstPageLoaded">
                    <bw hintText="暂无门店" type="order"></bw>
                </v>
                <t></t>
            </v>
        </r>
    </view>
</template>

<script>
var t = require('../../../c');
var e = require('../../$/a5');
var o = require('../../c');
(0, e.p)({
    pageProperties: o.aj,
    data: {
        firstPageLoaded: false,
        locationList: [],
        hasMore: true,
        storeNum: null,
        isSelectView: false,
        selectedStoreNo: null
    },
    activityNo: String,
    cursor: null,
    locationId: '',
    location: {},
    goodsId: '',
    onLoad: (0, t._)(function () {
        var that = this;
        var { goods_id: o, selected_store_no: r, select_view: i } = that.$query;
        that.goodsId = o;
        that.setData({
            selectedStoreNo: r || null,
            isSelectView: !!i
        });
        return (0, t.f)(that.tryGetLocationList(), function () {
            that.setData({
                firstPageLoaded: true
            });
        });
    }),
    callMember(e) {
        this.$click({
            page_el_sn: 7450029
        });
        var { item: o } = (0, t.g)(e);
        var { phoneNo: r = 0 } = o || {};
        if (r) {
            t.w
                .makePhoneCall({
                    phoneNumber: r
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
            (0, t._)(function (e, o) {
                var r = false;
                var i = setTimeout(() => {
                    r || ((r = true), o());
                }, 3000);
                return (0, t.G)(
                    (0, t.o)(
                        function () {
                            return (0, t.f)(t.w.getLocation({}), function (t) {
                                r || ((r = true), clearTimeout(i), e(t));
                            });
                        },
                        function (t) {
                            r || ((r = true), clearTimeout(i), o(t));
                        }
                    )
                );
            })
        ),
    tryGetLocationList: (0, t.bM)(
        (0, t._)(function () {
            var e;
            var that = this;
            var { activity_no: r } = that.$query;
            return (0, t.d)(
                function () {
                    if (!that.locationId) {
                        return (0, t.G)(
                            (0, t.o)(function () {
                                return (0, t.f)(that.getLocation().catch(t.e), function (e) {
                                    return (0, t.D)(function () {
                                        if (e) {
                                            return (0, t.f)(
                                                (0, t.eV)({
                                                    lat: e.latitude,
                                                    lng: e.longitude,
                                                    coord_type: 1
                                                }),
                                                function (t) {
                                                    that.locationId = t;
                                                }
                                            );
                                        }
                                    });
                                });
                            }, t.q)
                        );
                    }
                },
                function () {
                    return (0, t.G)(
                        (0, t.o)(function () {
                            return (0, t.f)(
                                that.$baseRequest({
                                    url: that.goodsId ? '/api/ktt_local_service/local_service_query/goods_store_list' : '/api/ktt_group/group_query/query_activity_store_list',
                                    convertToCamel: true,
                                    convertRequestToSnake: true,
                                    data: {
                                        locationId: that.locationId,
                                        size: 20,
                                        activityNo: r || null,
                                        cursor: that.cursor,
                                        goodsId: that.goodsId || null
                                    }
                                }),
                                function (r) {
                                    var i = (0, t.k)(r, 'result.storeList');
                                    that.setData({
                                        locationList: that.locationList.concat(i),
                                        storeNum: (null === (e = null == r ? void 0 : r.result) || void 0 === e ? void 0 : e.storeNum) || 0,
                                        hasMore: (0, t.k)(r, 'result.hasMore')
                                    });
                                    that.cursor = (0, t.k)(r, 'result.cursor');
                                }
                            );
                        }, t.q)
                    );
                }
            );
        })
    ),
    handleSelectStore(e) {
        var { storeInfo: o } = (0, t.g)(e);
        if (null == o ? void 0 : o.storeNo) {
            this.setData({
                selectedStoreNo: null == o ? void 0 : o.storeNo
            });
            this.$eventChannel.emitPromise(337, {
                storeInfo: o
            });
            (0, t.dy)();
        }
    }
});
</script>
<style>
page {
    background-color: #fff;
}
.be5 {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.be5.f8b {
    background-color: #fff;
}
.g7_ {
    background-color: #f0f0f0;
    color: #151516;
    font-size: 30rpx;
    font-weight: 400;
    height: 78rpx;
    line-height: 78rpx;
    padding-left: 32rpx;
}
.axl {
    background: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    justify-content: space-around;
    padding: 30rpx 12rpx 30rpx 32rpx;
}
.axl,
.axl .b6 {
    align-items: stretch;
    display: flex;
}
.axl .b6 {
    flex-direction: column;
    justify-content: center;
    padding-right: 30rpx;
    width: 546rpx;
}
.axl .b6 .t {
    color: #151516;
    font-size: 30rpx;
    height: 30rpx;
    line-height: 30rpx;
    white-space: nowrap;
}
.axl .b6 .axm,
.axl .b6 .t {
    font-family: PingFangSC-Regular;
    font-weight: 400;
    overflow: hidden;
    text-overflow: ellipsis;
    width: 516rpx;
}
.axl .b6 .axm {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #58595b;
    display: -webkit-box;
    font-size: 26rpx;
    line-height: 34rpx;
    margin-top: 16rpx;
    white-space: normal;
    word-break: break-all;
}
.axl .b6 .axm .axo,
.axl .b6 .axm .axp {
    display: inline-block;
}
.axl .b6 .axm .axp {
    background-color: #ededed;
    height: 24rpx;
    margin: 0 12rpx;
    vertical-align: -10%;
    width: 1px;
}
.axl .axq {
    display: flex;
    flex-direction: row;
    justify-content: flex-end;
}
.axl .axq .axu {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 86rpx;
}
.axl .axq .axu .ak_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1bd7.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 38rpx;
    width: 38rpx;
}
.axl .axq .axu .axv {
    color: #58595b;
    font-size: 24rpx;
    font-weight: 400;
    height: 34rpx;
    margin-top: 10rpx;
    width: 48rpx;
}
.g7- {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 32rpx;
    width: 100%;
}
.g7-,
.g7- .gy9 {
    overflow: hidden;
}
.g7- .gy9 {
    flex-grow: 1;
}
.g7- .gy9 .t {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
    white-space: nowrap;
}
.g7- .gy9 .axm,
.g7- .gy9 .t {
    overflow: hidden;
    text-overflow: ellipsis;
}
.g7- .gy9 .axm {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #58595b;
    display: -webkit-box;
    font-size: 26rpx;
    line-height: 34rpx;
    margin-top: 16rpx;
    white-space: normal;
    word-break: break-all;
}
.g7- .gy9 .axm .axo,
.g7- .gy9 .axm .axp {
    display: inline-block;
}
.g7- .gy9 .axm .axp {
    background-color: #ededed;
    height: 24rpx;
    margin: 0 12rpx;
    vertical-align: -10%;
    width: 1px;
}
.g7- .g8a {
    flex-shrink: 0;
    height: 44rpx;
    margin-left: 48rpx;
    width: 44rpx;
}
.g7- .g8a .bnh {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/3fba.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 32rpx auto;
    height: 100%;
    width: 100%;
}
.tt {
    flex-grow: 1;
}
</style>
