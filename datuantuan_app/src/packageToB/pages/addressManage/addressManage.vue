<template>
    <view>
        <r style="display: contents">
            <el usePlace title="退货地址"></el>
            <v class="a68">
                <block v-if="isInit">
                    <v class="t7">
                        <eg @onSearch="handleSearch" exClsSearchClass="aea" placeholder="搜索收货人姓名/手机号/地址" placeholderStyle="color: #9C9C9C"></eg>
                    </v>
                    <s @loadMore="handleLoadMore" :hasMore="hasMore" :loading="loading" noMoreBgColor="transparent" :rootMargin="300" v-if="addressIdList.length">
                        <v class="a_3">
                            <v class="item" v-for="(item, index) in addressIdList" :key="index">
                                <v @tap.native="handleChoose($event, { address: addressMap[item] })" class="dd" :data-address="addressMap[item]">
                                    <v class="bml">
                                        <v>
                                            <text class="j2">{{ addressMap[item].name }}</text>
                                            <text class="f4k">{{ addressMap[item].mobile }}</text>
                                        </v>
                                        <v class="e4i">{{ addressMap[item].addressDetail }}</v>
                                    </v>
                                    <block v-if="!isCtrAddress">
                                        <v class="bnh" v-if="chooseId === item"></v>
                                        <v class="u5" v-else>使用</v>
                                    </block>
                                </v>

                                <v class="f4o">
                                    <v class="left">
                                        <v class="f4q" v-if="activityLastUsedAddrId === item">此团购上次使用</v>
                                        <v class="f4p" v-else-if="isCtrAddress && addressMap[item].recentUseTimeStr">最近使用：{{ addressMap[item].recentUseTimeStr }}</v>
                                    </v>
                                    <v class="right">
                                        <v
                                            @tap.native="deleteAddress($event, { deleteAddressId: item, deleteIndex: index })"
                                            class="u5"
                                            :data-delete-address-id="item"
                                            :data-delete-index="index"
                                        >
                                            删除
                                        </v>
                                        <v @tap.native="editAddress($event, { index })" class="u5" :data-index="index">修改</v>
                                    </v>
                                </v>
                            </v>
                        </v>
                    </s>
                    <hw type="none" v-if="addressIdList.length">
                        <v class="ha" slot="body">
                            <v @tap.native="addAddress" class="hk">
                                <v class="dsy"></v>
                                添加新地址
                            </v>
                        </v>
                    </hw>
                    <block v-else>
                        <v class="a9p">
                            <bw hintText="暂无收货地址" type="default"></bw>
                        </v>
                        <hw type="none">
                            <v class="ha" slot="body">
                                <v @tap.native="addAddress" class="hk">
                                    <v class="dsy"></v>
                                    添加新地址
                                </v>
                            </v>
                        </hw>
                    </block>
                </block>
            </v>
            <iz
                @editAddrInvalid="editAddrInvalid($event, { tagId: 'editAddressModule' })"
                @saveAddrSuc="saveAddrSuc($event, { tagId: 'editAddressModule' })"
                :btnText="isCtrAddress ? '保存' : '保存并使用'"
                id="editAddressModule"
            ></iz>
            <an id="_wxModal"></an>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var d = require('../../../@babel/runtime/w');
var s = require('../../../c');
var t = require('../../$/a5');
var a = require('../../c');
require('../../../n/bh/a');
var r = d(
    d({}, s.dH),
    {},
    {
        modifyAddress: (0, s._)(function (e, t) {
            var that = this;
            return (0, s.o)(
                function () {
                    if (e.provinceId && e.cityId && e.districtId) {
                        var i = that.getAddressRegionsName(e);
                        return (0, s.f)(
                            (0, s.b)(
                                d(
                                    d({}, a.w),
                                    {},
                                    {
                                        data: i
                                    }
                                )
                            ),
                            function (e) {
                                if (e.success && t) {
                                    t(d({}, i));
                                }
                            }
                        );
                    }
                    t({
                        errorCode: 41428,
                        errorMsg: '非法地址'
                    });
                },
                function (e) {
                    if (t) {
                        t(e);
                    }
                }
            );
        }),
        getAddressRegionsName(e) {
            var { provinceId: d, cityId: s, districtId: t } = e;
            var a = (this.regionsDatas || []).find((e) => e.id === d);
            e.provinceName = a.region_name;
            var r = a.children.find((e) => e.id === s);
            e.cityName = r.region_name;
            var i = r.children.find((e) => e.id === t);
            e.districtName = i.region_name;
            return e;
        },
        createAddress: (0, s._)(function (e, t) {
            var that = this;
            return (0, s.o)(
                function () {
                    if (e.provinceId && e.cityId && e.districtId) {
                        var i = that.getAddressRegionsName(e);
                        return (0, s.f)(
                            (0, s.b)(
                                d(
                                    d({}, a.x),
                                    {},
                                    {
                                        data: i
                                    }
                                )
                            ),
                            function (e) {
                                var a = (0, s.k)(e, 'result.addressId');
                                if (a && t) {
                                    t(
                                        d(
                                            {
                                                addressId: a
                                            },
                                            i
                                        )
                                    );
                                }
                            }
                        );
                    }
                },
                function (e) {
                    if (t) {
                        t(e);
                    }
                }
            );
        }),
        deleteAddress: function (e) {
            return (0, s.f)(
                (0, s.o)(
                    function () {
                        var { deleteAddressId: t } = e;
                        return (0, s.f)(
                            (0, s.b)(
                                d(
                                    d({}, a.y),
                                    {},
                                    {
                                        data: {
                                            addressId: t
                                        }
                                    }
                                )
                            )
                        );
                    },
                    function (e) {
                        return e;
                    }
                )
            );
        }
    }
);
var i = (e) => (
    (e.province = e.provinceName),
    (e.city = e.cityName),
    (e.district = e.districtName),
    (e.addressDetail = e.province + (e.city === e.province ? '' : e.city) + e.district + e.address),
    (e.recentUseTimeStr = ((e) => {
        if (!e) {
            return '';
        }
        var d = (0, s.dC)();
        return e >= d ? '1天内' : Math.ceil((d - e) / 86400000) + '天前';
    })(e.recentUseAt)),
    e
);
var o = (e, d, s) =>
    s
        ? (e || []).filter((e) => {
              var t = d[e] || {};
              return t.name.indexOf(s) > -1 || t.mobile.indexOf(s) > -1 || (t.addressDetail || '').indexOf(s) > -1;
          })
        : e || [];
(0, t.p)({
    pageProperties: a.z,
    data: {
        addressMap: {},
        addressIdList: [],
        loading: false,
        hasMore: false,
        chooseId: '',
        searchValue: '',
        isCtrAddress: false,
        activityLastUsedAddrId: ''
    },
    pageNo: 1,
    pageSize: 10,
    allAddressIdList: [],
    onLoad: (0, s._)(function () {
        var that = this;
        var { address_id: d, is_ctr_address: t, activity_last_used_addr_id: a } = that.$query;
        return (0, s.f)(that.reloadAddressList(), function () {
            that.setData({
                isInit: true,
                chooseId: d,
                isCtrAddress: !!t,
                activityLastUsedAddrId: a || ''
            });
        });
    }),
    onReady() {
        this.editAddressModule = this.zpSelectComponent('#editAddressModule') || {};
        this.editAddressModule.setAddressControl(r);
    },
    reloadAddressList: (0, s._)(function () {
        var that = this;
        that.$showLoading();
        that.pageNo = 1;
        that.setData({
            loading: true
        });
        return (0, s.f)(
            that
                .$baseRequest(
                    d(
                        d({}, a.B),
                        {},
                        {
                            data: {}
                        }
                    )
                )
                .catch(s.e),
            function (d) {
                d = d || [];
                that.$hideLoading();
                var t = {};
                that.allAddressIdList = (0, s.k)(d, 'result.addressList').map((e) => ((t[e.addressId] = i(e)), e.addressId));
                that.setData({
                    addressMap: t,
                    addressIdList: that.allAddressIdList.slice(0, 1 * that.pageSize),
                    loading: false,
                    hasMore: that.allAddressIdList.length > 1 * that.pageSize
                });
                that.pageNo++;
            }
        );
    }),
    handleSearch(e) {
        var { value: d } = (0, s.g)(e);
        this.setData({
            searchValue: d
        });
        this.pageNo = 1;
        var t = o(this.allAddressIdList, this.addressMap, d);
        this.setData({
            addressIdList: t.slice(0, 1 * this.pageSize),
            hasMore: t.length > 1 * this.pageSize
        });
        this.pageNo++;
    },
    handleLoadMore() {
        var e = o(this.allAddressIdList, this.addressMap, this.searchValue);
        this.setData({
            addressIdList: e.slice(0, this.pageNo * this.pageSize),
            hasMore: e.length > this.pageNo * this.pageSize
        });
        this.pageNo++;
    },
    addAddress() {
        this.editAddressModule.show({
            windowTitle: '添加新地址'
        });
    },
    editAddrInvalid(e) {
        if (void 0 === e) {
            e = {};
        }
        var { curAddress: d } = (0, s.g)(e);
        if (d) {
            var { addressId: t } = d;
            var { addressIdList: a } = this;
            var r = 0;
            a.some((e, d) => e === t && ((r = d), true));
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
    editAddress(e) {
        var { index: d } = (0, s.g)(e);
        var { addressIdList: t, addressMap: a } = this;
        this.editAddressModule.show({
            windowTitle: '编辑地址',
            curAddress: a[t[d]],
            addressIdx: d
        });
    },
    execDeleteAddress: (0, s._)(function (d, t) {
        if (void 0 === d) {
            d = {};
        }
        var that = this;
        if (!that.actionLock) {
            that.actionLock = true;
            that.$showLoading();
            var { deleteAddressId: i, deleteIndex: o } = d;
            return (0, s.f)(
                r
                    .deleteAddress({
                        deleteAddressId: i
                    })
                    .catch((e) => {}),
                function (d) {
                    d = d || {};
                    that.$hideLoading();
                    if (d.success) {
                        var s = [...that.addressIdList];
                        s.splice(o, 1);
                        that.setData(
                            e(
                                {
                                    addressIdList: s
                                },
                                'addressMap.' + i,
                                null
                            )
                        );
                        that.updateLocalAddressList({
                            deleteAddressId: i
                        });
                        that.$showToast({
                            title: '删除地址成功'
                        });
                    }
                    that.actionLock = false;
                    if (t) {
                        t(d.success);
                    }
                }
            );
        }
    }),
    handleChoose(e) {
        var { address: d } = (0, s.g)(e);
        this.chooseAddress(d);
    },
    chooseAddress(e) {
        var { isCtrAddress: d } = this;
        d ||
            (this.setData({
                chooseId: e.addressId
            }),
            this.$eventChannel.emit(244, e),
            (0, s.dy)());
    },
    saveAddrSuc(d) {
        var { saveRlt: t, curAddress: a } = (0, s.g)(d);
        var { addressIdList: r } = this;
        var o = i(t);
        o
            ? (a && !a.addressId
                  ? (this.setData(
                        e(
                            {
                                addressIdList: [o.addressId].concat(r),
                                chooseId: o.addressId
                            },
                            'addressMap.' + o.addressId,
                            o
                        )
                    ),
                    this.$showToast({
                        title: '地址添加成功'
                    }),
                    this.updateLocalAddressList({
                        addAddress: o
                    }))
                  : (r.indexOf(o.addressId) > -1
                        ? this.setData(
                              e(
                                  {
                                      chooseId: o.addressId
                                  },
                                  'addressMap.' + o.addressId,
                                  o
                              )
                          )
                        : this.reloadAddressList(),
                    this.$showToast({
                        title: '地址修改成功'
                    })),
              this.chooseAddress(o))
            : this.reloadAddressList();
    },
    deleteAddress: (0, s._)(function (e) {
        var that = this;
        var { deleteAddressId: t, deleteIndex: a } = (0, s.g)(e);
        return (0, s.f)(
            that.$showModal({
                content: '确认删除此地址？',
                cancelText: '删除',
                confirmText: '取消'
            }),
            function (e) {
                if (null == e ? void 0 : e.cancel) {
                    that.execDeleteAddress(
                        {
                            deleteAddressId: t,
                            deleteIndex: a
                        },
                        (e) => {
                            if (e) {
                                that.editAddressModule.hide();
                                if (t === that.chooseId) {
                                    that.setData({
                                        chooseId: ''
                                    }),
                                        that.$eventChannel.emit(244, null);
                                }
                            }
                        }
                    );
                }
            }
        );
    }),
    updateLocalAddressList(e) {
        var { deleteAddressId: d, saveAddress: s, addAddress: t } = e;
        if (d) {
            this.allAddressIdList = this.allAddressIdList.filter((e) => e.address_id !== d);
        }
        if (t) {
            this.allAddressIdList = [t.addressId].concat(this.allAddressIdList);
        }
    }
});
</script>
<style>
.a68 {
    padding-bottom: calc(138rpx + env(safe-area-inset-bottom));
}
.a68 .t7 {
    border-bottom: 1px solid #f4f4f4;
}
.a68 .a_3 .item {
    background-color: #fff;
    width: 100%;
}
.a68 .a_3 .item,
.a68 .a_3 .item:not(:last-child) {
    margin-bottom: 24rpx;
}
.a68 .a_3 .item .u5 {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    color: #151516;
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    line-height: 1;
    width: 84rpx;
}
.a68 .a_3 .item .dd {
    align-items: center;
    display: flex;
    padding: 28rpx 32rpx 30rpx;
}
.a68 .a_3 .item .dd .bml {
    flex-grow: 1;
}
.a68 .a_3 .item .dd .bml .j2 {
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.a68 .a_3 .item .dd .bml .f4k {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 1;
    margin-left: 8rpx;
}
.a68 .a_3 .item .dd .bml .e4i {
    color: #151516;
    font-size: 28rpx;
    line-height: 37rpx;
    margin: 16rpx 0-7rpx;
}
.a68 .a_3 .item .dd .bnh {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e515.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 48rpx;
    margin-left: 32rpx;
    width: 48rpx;
}
.a68 .a_3 .item .dd .u5 {
    flex-shrink: 0;
    margin-left: 52rpx;
}
.a68 .a_3 .item .f4o {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx 2rpx;
}
.a68 .a_3 .item .f4o .left .f4p {
    color: #9c9c9c;
    font-size: 24rpx;
}
.a68 .a_3 .item .f4o .left .f4q {
    color: var(--theme-color-green, #07c160);
    font-size: 24rpx;
}
.a68 .a_3 .item .f4o .right {
    align-items: center;
    display: flex;
}
.a68 .a_3 .item .f4o .right .u5 {
    flex-shrink: 0;
}
.a68 .a_3 .item .f4o .right .u5:not(:last-child) {
    margin-right: 16rpx;
}
.a68 .a9p {
    margin-top: 270rpx;
    padding: 70rpx 0;
    position: relative;
}
.a68 .hk {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    height: 90rpx;
    justify-content: center;
    line-height: 90rpx;
    margin: auto;
    text-align: center;
    width: 702rpx;
}
.a68 .hk .dsy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/38fd.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 38rpx;
    margin-right: 8rpx;
    width: 36rpx;
}
.a68 .ha {
    padding: 24rpx;
}
</style>
