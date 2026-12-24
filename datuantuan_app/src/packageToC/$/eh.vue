<template>
    <view>
        <e useNew log="7472476" observerClass="axh external-class" v-if="storeItem && !isVerifyView">
            <v :class="isLocalLiving ? 'l2' : ''">
                <v class="axi">
                    <v class="t">适用门店（{{ storeNum }}家）</v>
                    <v @tap.native="s0($event, { log: '7472491' })" class="axj" data-log="7472491">
                        <v class="axk">{{ isLocalLiving ? '' : '查看' }}全部门店</v>
                        <v class="ev"></v>
                    </v>
                </v>
                <v class="axl">
                    <v class="b6">
                        <v class="t">{{ storeItem.storeName }}</v>
                        <v :class="'axm ' + (isLocalLiving ? '' : 'axn')">
                            <block v-if="storeItem.distanceDesc">
                                距你
                                <v class="axo">{{ storeItem.distanceDesc }}</v>
                                <v class="axp"></v>
                            </block>
                            <text>{{ storeItem.provinceName + storeItem.cityName + storeItem.districtName }}{{ storeItem.shippingAddress || storeItem.address || '' }}</text>
                        </v>
                    </v>
                    <v class="axq">
                        <v @tap.native="callMember($event, { log: '7472534' })" class="axu" data-log="7472534">
                            <v class="ak_"></v>
                            <v class="axv">电话</v>
                        </v>
                    </v>
                </v>
            </v>
        </e>
        <e useNew :log="trackingInfo.verifyStoreCard" observerClass="axw external-class" v-if="isVerifyView">
            <v class="fo">核销门店</v>
            <v class="axx" v-if="storeItem">
                <v class="axy">
                    <v class="axz">{{ storeItem.storeName }}</v>
                    <e
                        useNew
                        @tap.native="s1($event, { elSn: trackingInfo.verifyStoreMoreBtn })"
                        :data-el-sn="trackingInfo.verifyStoreMoreBtn"
                        :log="trackingInfo.verifyStoreMoreBtn"
                        observerClass="ax0"
                    >
                        更换门店
                        <v class="ev"></v>
                    </e>
                </v>
                <v class="ax1">
                    <block v-if="storeItem.distanceDesc">
                        距你
                        <v class="axo">{{ storeItem.distanceDesc }}</v>
                        <v class="axp"></v>
                    </block>
                    <text>{{ storeItem.provinceName + storeItem.cityName + storeItem.districtName }}{{ storeItem.shippingAddress || storeItem.address || '' }}</text>
                </v>
            </v>
            <v class="tt" v-else-if="firstLoaded">
                <e
                    useNew
                    @tap.native="s1($event, { elSn: trackingInfo.verifyStoreSelectBtn })"
                    :data-el-sn="trackingInfo.verifyStoreSelectBtn"
                    :log="trackingInfo.verifyStoreSelectBtn"
                    observerClass="ax2"
                >
                    <v class="ax3"></v>
                    选择门店
                </e>
            </v>
        </e>
    </view>
</template>

<script>
import __wtu_imp_e from '../../e/b1/b';
import __wtu_imp_a from '../../e/bv/e';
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
</script>
<style>
.axh,
.axh .axi {
    background: #fff;
}
.axh .axi {
    align-items: center;
    display: flex;
    flex-direction: row;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 24rpx 0 32rpx;
    width: 750rpx;
}
.axh .axi .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 600;
    height: 32rpx;
    line-height: 32rpx;
    max-width: 500rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.axh .axi .axj {
    display: flex;
    flex-direction: row;
    justify-content: flex-end;
    width: 226rpx;
}
.axh .axi .axj .axk {
    color: #9c9c9c;
    font-size: 28rpx;
    font-weight: 400;
    height: 28rpx;
    line-height: 28rpx;
    margin-right: 8rpx;
    text-align: right;
    width: 170rpx;
}
.axh .axi .axj .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/764f.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    width: 24rpx;
}
.axh .axl {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    justify-content: space-around;
    padding: 30rpx 12rpx 30rpx 32rpx;
}
.axh .axl,
.axh .axl .b6 {
    align-items: stretch;
    display: flex;
}
.axh .axl .b6 {
    flex-direction: column;
    justify-content: center;
    padding-right: 30rpx;
    width: 520rpx;
}
.axh .axl .b6 .t {
    color: #151516;
    font-size: 30rpx;
    height: 30rpx;
    line-height: 30rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.axh .axl .b6 .axm,
.axh .axl .b6 .t {
    font-family: PingFangSC-Regular;
    font-weight: 400;
    width: 516rpx;
}
.axh .axl .b6 .axm {
    color: #58595b;
    font-size: 26rpx;
    line-height: 34rpx;
    margin-top: 16rpx;
}
.axh .axl .b6 .axm.axn {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.axh .axl .b6 .axm .axo {
    display: inline-block;
}
.axh .axl .b6 .axm .axp {
    background-color: #ededed;
    display: inline-block;
    height: 24rpx;
    margin: 0 12rpx;
    vertical-align: -10%;
    width: 1px;
}
.axh .axl .axq {
    display: flex;
    flex-direction: row;
    justify-content: flex-end;
}
.axh .axl .axq .axu {
    align-items: center;
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 86rpx;
}
.axh .axl .axq .axu .ak_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1bd7.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 38rpx;
    width: 38rpx;
}
.axh .axl .axq .axu .axv {
    color: #58595b;
    font-size: 24rpx;
    font-weight: 400;
    height: 34rpx;
    margin-top: 10rpx;
    width: 48rpx;
}
.l2 {
    padding: 32rpx;
}
.l2 .axi {
    height: 100%;
    padding: 0;
    width: 100%;
}
.l2 .axi .t {
    font-size: 30rpx;
    line-height: 36rpx;
}
.l2 .axi .axj {
    align-items: center;
    width: auto;
}
.l2 .axi .axj .axk {
    font-size: 24rpx;
}
.l2 .axl {
    border-top: none;
    padding: 24rpx 0 0;
}
.l2 .axl .b6 {
    flex-grow: 1;
}
.l2 .axl .b6 .axm,
.l2 .axl .b6 .t {
    width: 100%;
}
.l2 .axl .b6 .t {
    color: #151516;
    font-size: 28rpx;
}
.l2 .axl .b6 .axm {
    color: #58595b;
    font-size: 26rpx;
    line-height: 34rpx;
    margin-top: 16rpx;
}
.l2 .axl .axq {
    flex-shrink: 0;
}
.axw {
    background-color: #fff;
    width: 100%;
}
.axw .fo {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    height: 96rpx;
    line-height: 96rpx;
    padding: 0 32rpx;
}
.axw .axx {
    padding: 32rpx 0;
}
.axw .axx .axy {
    align-items: center;
    display: flex;
    justify-content: space-between;
    overflow: hidden;
    padding: 0 24rpx 0 32rpx;
}
.axw .axx .axy .axz {
    color: #151516;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.axw .axx .axy .ax0 {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    line-height: 1;
    position: relative;
}
.axw .axx .axy .ax0 .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/24b8.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 26rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.axw .axx .ax1 {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    color: #9c9c9c;
    display: -webkit-box;
    font-size: 26rpx;
    line-height: 34rpx;
    margin-top: 16rpx;
    overflow: hidden;
    padding: 0 32rpx;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.axw .axx .ax1 .axo,
.axw .axx .ax1 .axp {
    display: inline-block;
}
.axw .axx .ax1 .axp {
    background-color: #ededed;
    height: 24rpx;
    margin: 0 12rpx;
    vertical-align: -10%;
    width: 1px;
}
.axw .tt {
    height: 176rpx;
    width: 100%;
}
.axw .tt,
.axw .tt .ax2 {
    align-items: center;
    display: flex;
    justify-content: center;
}
.axw .tt .ax2 {
    background-color: #fff;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    height: 60rpx !important;
    line-height: 1;
    width: 174rpx !important;
}
.axw .tt .ax2 .ax3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4941.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 22rpx;
    margin-right: 8rpx;
    width: 22rpx;
}
</style>
