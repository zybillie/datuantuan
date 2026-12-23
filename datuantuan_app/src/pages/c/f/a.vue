<template>
    <view>
        <v class="ha5">
            <v class="ha6">
                <v class="ha7">{{ supportExpress ? '支持快递和小区配送' : '支持配送的小区' }}</v>
            </v>
            <v class="b4h" :style="isDisplayEntry ? '' : 'padding-bottom:32rpx;'">
                <v class="gyb" v-if="!(showMore && index > 1)" v-for="(sitItem, index) in addresses" :key="index">
                    <v class="ha-">
                        <v class="hba"></v>
                    </v>

                    <v class="dd">
                        <v class="a0y">
                            <v class="j2" :style="sitItem.siteName ? '' : 'background:#ececec; width: 128rpx;'">{{ sitItem.siteName }}</v>
                            <v class="bo4" v-if="sitItem.distanceStr">{{ sitItem.distanceStr }}</v>
                        </v>
                    </v>

                    <v class="ha8" v-if="sitItem.startDeliveryNumber">
                        <v class="c6l">
                            <v class="ewv"></v>
                            <v class="ha_" :style="'width: ' + ((220 * sitItem.currPurchaseNumber) / sitItem.startDeliveryNumber || 0) + 'rpx'"></v>
                        </v>
                        <v class="ha9">
                            {{
                                sitItem.currPurchaseNumber >= sitItem.startDeliveryNumber
                                    ? '已达到起送件数'
                                    : '还差' + (sitItem.startDeliveryNumber - sitItem.currPurchaseNumber || 0) + '件起送'
                            }}
                        </v>
                    </v>
                </v>
            </v>
            <v @tap.native="aep" class="hbb" v-if="!(showMore && collectionSiteList.length > 2) && isDisplayEntry">
                <g externalClass="hbc" src="https://promotion.pddpic.com/promo/ktt/wx/97a8.png.slim.png"></g>
                <v>没有我的小区？查看我小区的团购</v>
                <g externalClass="hbd" src="https://promotion.pddpic.com/promo/ktt/wx/284a.png.slim.png"></g>
            </v>
            <block v-if="collectionSiteList.length > 2">
                <v @tap.native.stop.prevent="showMore" class="dp-" v-if="showMore">
                    <text>查看全部</text>
                    <v class="x1"></v>
                </v>
                <v @tap.native.stop.prevent="showMore" class="dp-" :style="'padding-top:' + (!(showMore && collectionSiteList.length > 2) ? '0rpx' : '32rpx')" v-else>
                    <text>收起</text>
                    <g externalClass="zt"></g>
                </v>
            </block>
        </v>
    </view>
</template>

<script>
import g from '../../../e/bz/d';
import a from '../../../e/bv/e';
var t = require('../../../@babel/runtime/w');
var i = require('../../../c');
var e = require('../../$/jk');
(0, i.p)({
    p: {
        collectionActivityNo: [0, ''],
        collectionSiteList: [
            4,
            [],
            function (t) {
                this.onLoadData();
                if (t && t.length) {
                    this.s({
                        addresses: t
                    });
                }
            }
        ],
        supportExpress: [2, false]
    },
    d: {
        addresses: {},
        showMore: true,
        isDisplayEntry: false
    },
    lifetimes: {},
    location: {},
    locationId: null,
    m: {
        tryGetLocation: (0, i._)(function () {
            var that = this;
            var { collectionSiteList: e = [] } = that;
            if (!(e && e.length < 3)) {
                return (0, i.f)((0, i.eU)('scope.userLocation'), function (e) {
                    var o;
                    var n;
                    return (0, i.d)(
                        function () {
                            if (e) {
                                return (0, i.f)(i.w.getLocation({}).catch(i.e), function (t) {
                                    o = t;
                                    return (0, i.D)(function () {
                                        if ((null == o ? void 0 : o.latitude) && (null == o ? void 0 : o.longitude)) {
                                            return (0, i.f)(
                                                (0, i.eV)({
                                                    lat: null == o ? void 0 : o.latitude,
                                                    lng: null == o ? void 0 : o.longitude,
                                                    coord_type: 1
                                                }).catch(i.e),
                                                function (t) {
                                                    n = t;
                                                }
                                            );
                                        }
                                    });
                                });
                            }
                        },
                        function () {
                            var i = !!(null == o ? void 0 : o.latitude) && !!o.longitude;
                            that.locationId = n || null;
                            that.s({
                                hasLocation: i
                            });
                        }
                    );
                });
            }
        }),
        showMore() {
            this.s({
                showMore: !this.showMore
            });
        },
        aep() {
            (0, i.O)({
                url: i.L.index
            });
        },
        onLoadData: (0, i._)(function () {
            var that = this;
            var { collectionActivityNo: n } = that;
            if (n) {
                that.s({
                    loading: true
                });
                return (0, i.f)(that.tryGetLocation(), function () {
                    return (0, i.f)(
                        (0, i.b)(
                            t(
                                t({}, e.g),
                                {},
                                {
                                    noErrorToast: true,
                                    data: {
                                        collectionActivityNo: n,
                                        pageSize: 200,
                                        pageNo: 1,
                                        keyword: '',
                                        locationId: that.locationId || null
                                    }
                                }
                            )
                        ).catch(i.e),
                        function (t) {
                            var e = {};
                            that.collectionSiteList.forEach((t) => {
                                if (t.siteNo) {
                                    e[t.siteNo] = t;
                                }
                            });
                            var n = (t && t.result) || {};
                            that.s({
                                isDisplayEntry: n.isDisplayEntry
                            });
                            var r = (n.addressInfoList || []).map(
                                (t) => (
                                    t.distance && (t.distanceStr = that.formatDistance(t.distance)),
                                    (t.currPurchaseNumber = (0, i.k)(e, t.siteNo + '.currPurchaseNumber')),
                                    (t.startDeliveryNumber = (0, i.k)(e, t.siteNo + '.startDeliveryNumber')),
                                    t
                                )
                            );
                            if (r.length) {
                                that.s({
                                    addresses: r
                                });
                            }
                            that.s({
                                loading: false
                            });
                        }
                    );
                });
            }
        }),
        formatDistance: (t) => (t ? (t < 100 ? t + 'm' : t > 100000 ? '>100km' : (t / 1000).toFixed(1) + 'km') : '')
    }
});
</script>
<style>
.ha5 {
    border-radius: 16rpx;
    overflow: hidden;
    width: 686rpx;
}
.ha5 .ha6 {
    align-items: center;
    display: flex;
    margin-bottom: 22rpx;
}
.ha5 .ha7 {
    color: #151516;
    font-size: 30rpx;
    font-weight: 400;
    height: 30rpx;
    line-height: 30rpx;
}
.ha5 .b4h {
    background: rgba(0, 0, 0, 0.03);
    border-top-left-radius: 16rpx;
    border-top-right-radius: 16rpx;
    overflow: hidden;
}
.ha5 .ha8 {
    align-items: center;
    display: flex;
    flex-direction: row;
    height: 28rpx;
    margin-top: 20rpx;
    width: 680rpx;
}
.ha5 .ha8 .ha9 {
    color: #58595b;
    font-size: 28rpx;
    height: 28rpx;
    line-height: 28rpx;
    margin-left: 14rpx;
}
.ha5 .ha8 .c6l {
    height: 16rpx;
    margin-left: 68rpx;
    position: relative;
    width: 220rpx;
}
.ha5 .ha8 .c6l .ewv {
    background-color: #ececec;
    border-radius: 16rpx;
    width: 220rpx;
}
.ha5 .ha8 .c6l .ewv,
.ha5 .ha8 .c6l .ha_ {
    height: 16rpx;
    left: 0;
    overflow: hidden;
    position: absolute;
    top: 0;
}
.ha5 .ha8 .c6l .ha_ {
    background: #07c160;
    border-radius: 14rpx;
    max-width: 220rpx;
    width: 0rpx;
}
.ha5 .gyb {
    display: flex;
    flex-direction: column;
    position: relative;
    width: 686rpx;
}
.ha5 .gyb .ha- {
    left: 0;
    position: absolute;
    top: 0;
}
.ha5 .gyb .ha- .hba {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b24c.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    margin: 32rpx 4rpx 0 24rpx;
    width: 36rpx;
}
.ha5 .gyb .dd {
    flex: 1;
    margin: 32rpx 32rpx 0rpx 72rpx;
}
.ha5 .gyb .dd .a0y {
    align-items: center;
    display: flex;
    justify-content: space-between;
    padding-right: 26rpx;
}
.ha5 .gyb .dd .a0y .j2 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 500;
    height: 36rpx;
    line-height: 36rpx;
    overflow: hidden;
}
.ha5 .gyb .dd .a0y .bo4 {
    color: #58505b;
    flex-shrink: 0;
    font-size: 28rpx;
    margin-left: 4rpx;
}
.ha5 .hbb {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    color: #07c160;
    display: flex;
    flex-direction: row;
    font-size: 28rpx;
    font-weight: 400;
    height: 100rpx;
    line-height: 28rpx;
    padding-left: 24rpx;
    text-align: center;
}
.ha5 .hbb .hbc {
    height: 36rpx;
    margin-right: 8rpx;
    width: 34rpx;
}
.ha5 .hbb .hbd {
    height: 22rpx;
    margin-left: 6rpx;
    width: 12rpx;
}
.ha5 .dp- {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: center;
    padding: 32rpx 0;
}
.ha5 .dp- text {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    height: 26rpx;
    line-height: 26rpx;
    margin-right: 8rpx;
}
.ha5 .dp- .x1 {
    border-right: 2rpx solid #9c9c9c;
    margin-bottom: 10rpx;
    transform: rotate(135deg);
}
.ha5 .dp- .x1,
.ha5 .dp- .zt {
    border-top: 2rpx solid #9c9c9c;
    height: 16rpx;
    width: 16rpx;
}
.ha5 .dp- .zt {
    border-left: 2rpx solid #9c9c9c;
    transform: rotate(45deg);
}
</style>
