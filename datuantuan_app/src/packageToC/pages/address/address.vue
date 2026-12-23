<template>
    <view>
        <r style="display: contents">
            <el usePlace title="收货地址"></el>
            <v class="gz2" v-if="isFromModify">商品可能已交付快递公司，修改地址需要团长审核</v>
            <v class="gz2" v-else-if="showDefaultAddressDeletedTip">默认地址已删除，可重新设置默认地址</v>
            <v class="t7">
                <eg @onSearch="handleSearch" exClsSearchClass="aea" placeholder="搜索收货人姓名/手机号/地址" placeholderStyle="color: #9C9C9C"></eg>
            </v>
            <block v-if="isInit">
                <e useNew :log="tracking.addressItemImpr" observerClass="item" v-for="(item, index) in addresses" :key="index">
                    <v @tap.native="parseEventDynamicCode($event, needBack ? 'handleChoose' : '')" class="dd" :data-item="item">
                        <v class="bml">
                            <v>
                                <text class="j2">{{ item.name }}</text>
                                <text class="f4k">{{ item.mobile }}</text>
                            </v>
                            <v class="e4i">{{ item.addressDetail }}</v>
                            <v class="f4l" v-if="!item.isValid">行政区划有变动，需更新地址信息</v>
                            <v class="f4m" v-if="noShippingAddress[item.province_id] || noShippingCities[item.city_id] || noShippingCities[item.district_id]">超出配送范围</v>
                        </v>
                        <block v-if="!isCtrAddress">
                            <v class="bnh" v-if="choosedId === item.address_id"></v>
                            <v class="u5" v-else>使用</v>
                        </block>
                    </v>

                    <v class="f4o">
                        <v class="left">
                            <e
                                useNew
                                @tap.native="YZ($event, { addressId: item.address_id })"
                                :data-address-id="item.address_id"
                                :log="tracking.setDefaultbtn"
                                :observerClass="'dza ' + (defaultAddressId === item.address_id ? 'h7' : '')"
                            >
                                <m :select="defaultAddressId === item.address_id"></m>
                                <text class="dl" v-if="defaultAddressId === item.address_id">已设默认</text>
                                <text class="dl" v-else>默认</text>
                            </e>
                        </v>
                        <v class="right">
                            <v
                                @tap.native="deleteAddress($event, { deleteAddressId: item.address_id, deleteIndex: index })"
                                class="u5"
                                :data-delete-address-id="item.address_id"
                                :data-delete-index="index"
                            >
                                删除
                            </v>
                            <v @tap.native="editAddress($event, { index })" class="u5" :data-index="index">修改</v>
                        </v>
                    </v>
                </e>
                <v class="tt" v-if="addresses.length === 0">
                    <bw :hintText="'暂无' + (searchValue ? '搜索结果' : '收货地址')" type="default"></bw>
                </v>
                <t deltaHeight="260"></t>
                <v class="gz3">
                    <v @tap.native="addAddress" class="hk">
                        <v class="dsy"></v>
                        <e useNew :log="tracking.addBtnImpr">添加新地址</e>
                    </v>
                    <v @tap.native="Y1" class="hk gz4">从微信添加地址</v>
                    <t></t>
                </v>
            </block>
            <iz
                @editAddrInvalid="editAddrInvalid($event, { tagId: 'editAddressModule' })"
                @saveAddrSuc="saveAddrSuc($event, { tagId: 'editAddressModule' })"
                :btnText="btnText"
                id="editAddressModule"
            ></iz>
            <an id="_wxModal"></an>
            <i canBgClose highlightBtn wxModal id="default-addr-explain-modal">
                <v class="gz5">
                    <v class="t">下单时将默认使用此地址</v>
                    <v class="gz6">
                        <v class="gz7">
                            <v class="lj">姓名</v>
                            <v class="e0c">{{ defaultAddressExplainInfo.name }}</v>
                        </v>
                        <v class="gz7">
                            <v class="lj">电话</v>
                            <v class="e0c">{{ defaultAddressExplainInfo.mobile }}</v>
                        </v>
                        <v class="gz7">
                            <v class="lj">地址</v>
                            <v class="e0c">{{ defaultAddressExplainInfo.addressDetail }}</v>
                        </v>
                    </v>
                </v>
            </i>
        </r>
    </view>
</template>

<script>
var d = require('../../../@babel/runtime/a');
var e = require('../../../@babel/runtime/w');
var s = require('../../../c');
var t = require('../../$/kn');
var i = require('../../c');
var r = require('../../$/k0');
var a = {
    url: '/api/origenes/addresses',
    noDataLog: true
};
var n = {
    url: '/api/origenes/address',
    noDataLog: true
};
var o = {
    url: '/api/origenes/address_info/{address_id}',
    noDataLog: true
};
var l = {
    url: '/api/origenes/address/delete/{address_id}',
    noDataLog: true
};
var c = e(
    e({}, s.dH),
    {},
    {
        modifyAddress: (0, s._)(function (d, t) {
            var that = this;
            return (0, s.o)(
                function () {
                    if (d.provinceId && d.cityId && d.districtId) {
                        var r = that.formatAddressParams(d);
                        return (0, s.f)(
                            (0, s.b)(
                                e(
                                    e({}, o),
                                    {},
                                    {
                                        url: o.url.replace('{address_id}', d.addressId),
                                        data: r
                                    }
                                )
                            ),
                            function (e) {
                                if (true === e.result) {
                                    that.getAddressDetail(d.addressId, (d) => {
                                        if (d.errorCode) {
                                            if (t) {
                                                t(e);
                                            }
                                        } else {
                                            if (t) {
                                                t(d);
                                            }
                                        }
                                    });
                                } else {
                                    if (t) {
                                        t(e);
                                    }
                                }
                            }
                        );
                    }
                    t({
                        errorCode: 41428,
                        errorMsg: '非法地址'
                    });
                },
                function (d) {
                    if (t) {
                        t(d);
                    }
                }
            );
        }),
        getAddressDetail(d, i) {
            (0, s.b)(
                e(
                    e({}, t.g),
                    {},
                    {
                        url: t.g.url.replace('{address_id}', d),
                        convertToCamel: true
                    }
                )
            ).then(
                (d) => {
                    if (i) {
                        i(d);
                    }
                },
                (d) => {
                    if (i) {
                        i({
                            errorCode: d.error_code,
                            errorMsg: d.error_msg
                        });
                    }
                }
            );
        },
        createAddress: (0, s._)(function (d, t) {
            var that = this;
            return (0, s.o)(
                function () {
                    if (d.provinceId && d.cityId && d.districtId) {
                        var r = that.formatAddressParams(d);
                        return (0, s.f)(
                            (0, s.b)(
                                e(
                                    e({}, n),
                                    {},
                                    {
                                        data: r
                                    }
                                )
                            ),
                            function (d) {
                                var e = d && d.address_id;
                                if (e) {
                                    that.getAddressDetail(e, (e) => {
                                        if (e.errorCode) {
                                            if (t) {
                                                t(d);
                                            }
                                        } else {
                                            if (t) {
                                                t(e);
                                            }
                                        }
                                    });
                                } else {
                                    if (t) {
                                        t(d);
                                    }
                                }
                            }
                        );
                    }
                },
                function (d) {
                    if (t) {
                        t(d);
                    }
                }
            );
        }),
        deleteAddress: function (d) {
            return (0, s.f)(
                (0, s.o)(
                    function () {
                        var { deleteAddressId: t, newDefaultAddressId: i } = d;
                        var r = {
                            default_id: i
                        };
                        return (0, s.f)(
                            (0, s.b)(
                                e(
                                    e({}, l),
                                    {},
                                    {
                                        url: l.url.replace('{address_id}', t),
                                        data: r
                                    }
                                )
                            )
                        );
                    },
                    function (d) {
                        return d;
                    }
                )
            );
        },
        formatAddressParams(d) {
            var e = {
                name: d.name,
                mobile: d.mobile,
                province_id: d.provinceId,
                city_id: d.cityId,
                district_id: d.districtId,
                address: d.address
            };
            if (d.isDefaultAddress) {
                e.is_default = 1;
            }
            return e;
        }
    }
);
var u = {
    url: '/api/ktt_gateway/user/setting/common/c_modify',
    $c: true,
    $s: true
};
var h = {
    addressItemImpr: 3433459,
    setDefaultbtn: 8493700,
    editBtnClick: 3433461,
    deleteBtnClick: 8496773,
    addressItemSelectBtnClick: 3433460,
    addBtnImpr: 3433462,
    addBtnClick: 3433463
};
var f = (d) => (
    (d.addressDetail = d.province + (d.city === d.province ? '' : d.city) + d.district + d.address),
    (d.isValid = !d.address_check || (d.address_check.is_validate_province_id && d.address_check.is_validate_city_id)),
    (d.isProviceValid = d.isValid || d.address_check.is_validate_province_id),
    (d.isCityValid = d.isValid || d.address_check.is_validate_city_id),
    d
);
var A = (d, e) => (d || []).filter((d) => d.name.indexOf(e) > -1 || d.mobile.indexOf(e) > -1 || (d.addressDetail || '').indexOf(e) > -1);
(0, s.f_)({
    pageProperties: i.d,
    noNeedProxy: true,
    data: {
        addresses: [],
        choosedId: '',
        isInit: false,
        noShippingAddress: {},
        noShippingCities: {},
        searchValue: '',
        btnText: '',
        needBack: true,
        isCtrAddress: false,
        isFromModify: false,
        defaultAddressId: '',
        showDefaultAddressDeletedTip: false,
        defaultAddressExplainInfo: null,
        tracking: h
    },
    initProperties: {
        params: void 0,
        localAddressList: void 0,
        editAddressModule: null,
        actionLock: false,
        defaultAddressSetting: false
    },
    methods: {
        onSign(d) {
            var { choosed_id: e = '', is_ctr_address: s = false, address_scene: t, is_from_modify: i } = d;
            var r = s ? '保存' : '保存并使用';
            var a = !s;
            var n = false;
            this.s({
                isFromModify: !!i
            });
            if ('1' === t) {
                r = '保存并支付';
                a = true;
                n = true;
            }
            this.params = d;
            this.loadAddresses().then(() => {
                this.getCostTemplate();
                this.YY();
                this.$setDataAsync({
                    btnText: r,
                    needBack: a,
                    choosedId: e,
                    isCtrAddress: !!s,
                    isInit: true
                }).then(() => {
                    if (n) {
                        var { addresses: d } = this;
                        var s = d.findIndex((d) => d.address_id === e);
                        if (s >= 0) {
                            this._YU(s);
                        }
                    }
                });
            });
        },
        loadAddresses: (0, s._)(function () {
            var that = this;
            that.$showLoading({
                title: '加载中'
            });
            return (0, s.f)(
                (0, s.b)(
                    e(
                        e({}, a),
                        {},
                        {
                            data: {}
                        }
                    )
                ).catch(s.e),
                function (e) {
                    var s = ((e = e || []) || []).map(f);
                    that.localAddressList = s;
                    that.$hideLoading();
                    that.s({
                        addresses: s
                    });
                }
            );
        }),
        addAddress() {
            this.$click({
                page_el_sn: h.addBtnClick
            });
            this.editAddressModule.show({
                windowTitle: '添加新地址'
            });
        },
        editAddrInvalid(d) {
            if (void 0 === d) {
                d = {};
            }
            var { curAddress: e } = (0, s.g)(d);
            if (e) {
                var { addressId: t } = e;
                var { addresses: i } = this;
                var r = 0;
                i.some((d, e) => d.address_id === t && ((r = e), true));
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
        _YU(d) {
            var { addresses: e } = this;
            this.editAddressModule.show({
                windowTitle: '编辑地址',
                curAddress: (0, s.gA)(e[d]),
                addressIdx: d
            });
        },
        editAddress(d) {
            var { index: e } = (0, s.g)(d);
            this.$click({
                page_el_sn: h.editBtnClick
            });
            this._YU(e);
        },
        execDeleteAddress: (0, s._)(function (d, e) {
            if (void 0 === d) {
                d = {};
            }
            var that = this;
            if (!that.actionLock) {
                that.actionLock = true;
                that.$showLoading();
                var { deleteAddressId: i, deleteIndex: r } = d;
                var { addresses: a } = that;
                var n = null;
                if (a.length > 1) {
                    var o = a[(r + 1) % a.length];
                    if (o) {
                        n = o.addressId;
                    }
                }
                return (0, s.f)(
                    c
                        .deleteAddress({
                            deleteAddressId: i,
                            newDefaultAddressId: n
                        })
                        .catch((d) => {}),
                    function (d) {
                        d = d || {};
                        that.$hideLoading();
                        if (d.error_code) {
                            (0, s.h)({
                                title: d.error_msg || '删除地址失败',
                                icon: 'none'
                            });
                        } else {
                            if (d.default_id) {
                                var n = [...a];
                                n.splice(r, 1);
                                that.s({
                                    addresses: n
                                });
                                that.updateLocalAddressList({
                                    deleteAddressId: i
                                });
                            }
                            (0, s.h)({
                                title: '删除地址成功',
                                icon: 'none'
                            });
                        }
                        that.actionLock = false;
                        if (e) {
                            e(!d.error_code);
                        }
                    }
                );
            }
        }),
        updateLocalAddressList: (0, s._)(function (d) {
            var { deleteAddressId: e, saveAddress: t, addAddress: i } = d;
            var that = this;
            return (0, s.d)(
                function () {
                    if (e) {
                        that.localAddressList = that.localAddressList.filter((d) => d.address_id !== e);
                        return (0, s.D)(function () {
                            if (e && e === that.defaultAddressId) {
                                return (0, s.a8)(that.setDefaultAddress('', true));
                            }
                        });
                    }
                },
                function () {
                    if (t) {
                        that.localAddressList = that.localAddressList.map((d) => (d.address_id === t.address_id ? t : d));
                    }
                    if (i) {
                        that.localAddressList.push(i);
                    }
                    that.Y0();
                }
            );
        }),
        _YV(d) {
            var { choosedId: e, provinceId: t, cityId: i, districtId: r } = d;
            var { noShippingAddress: a, noShippingCities: n } = this;
            if (!(a[t] || n[i] || n[r])) {
                this.s({
                    choosedId: e
                });
                return true;
            }
            (0, s.h)({
                title: '选择地址超出配送范围',
                icon: 'none'
            });
        },
        YW() {
            var { choosedId: d } = this;
            s.J.trigger(126, d);
            s.w
                .setStorage({
                    key: '12',
                    data: d
                })
                .catch(s.e);
            (0, s.dy)();
        },
        handleChoose(d) {
            this.$click({
                page_el_sn: h.addressItemSelectBtnClick
            });
            var { item: e } = (0, s.g)(d);
            this.YX(e);
        },
        YX(d) {
            if (this.needBack) {
                var { address_id: e, province_id: s, city_id: t, district_id: i } = d || {};
                if (
                    this._YV({
                        choosedId: e,
                        provinceId: s,
                        cityId: t,
                        districtId: i
                    })
                ) {
                    this.YW();
                }
            }
        },
        onReady() {
            this.editAddressModule = this.zpSelectComponent('#editAddressModule') || {};
            this.editAddressModule.setAddressControl(c);
        },
        saveAddrSuc(e) {
            var { saveRlt: t, curAddress: i, params: r } = (0, s.g)(e);
            var { addresses: a } = this;
            if (t) {
                var n = f((0, s.hx)(t));
                if (i && !i.addressId) {
                    this.s({
                        addresses: a.concat(n),
                        choosedId: t.addressId
                    });
                    this.updateLocalAddressList({
                        addAddress: n
                    });
                    try {
                        uni.setStorage({
                            key: '12',
                            data: t.addressId
                        });
                    } catch (e) {
                        console.log('CatchClause', e);
                        console.log('CatchClause', e);
                        (0, s.aJ)({
                            e: e,
                            msg: 'set localStorage fail'
                        });
                    }
                    (0, s.h)({
                        title: '地址添加成功',
                        icon: 'none'
                    });
                } else {
                    var o = a.map((d) => d.address_id).indexOf(t.addressId);
                    o > -1
                        ? (this.s(d(d({}, 'addresses[' + o + ']', n), 'choosedId', t.addressId)),
                          this.updateLocalAddressList({
                              saveAddress: n
                          }))
                        : this.loadAddresses();
                    (0, s.h)({
                        title: '地址修改成功',
                        icon: 'none'
                    });
                }
            } else {
                this.loadAddresses();
            }
            if (
                this._YV({
                    choosedId: t.addressId,
                    provinceId: r.provinceId,
                    cityId: r.cityId
                }) &&
                t &&
                this.needBack
            ) {
                this.YW();
            }
        },
        getCostTemplate() {
            if (this.params.need_check_no_shipping) {
                s.J.listen(149, (d) => {
                    var { noShippingAddress: e, noShippingCities: s } = d;
                    this.s({
                        noShippingAddress: e,
                        noShippingCities: s
                    });
                });
            }
        },
        deleteAddress: (0, s._)(function (d) {
            var that = this;
            var { deleteAddressId: t, deleteIndex: i } = (0, s.g)(d);
            that.$click({
                page_el_sn: h.deleteBtnClick
            });
            return (0, s.f)(
                that.$showModal({
                    content: '确认删除此地址？',
                    cancelText: '删除',
                    confirmText: '取消'
                }),
                function (d) {
                    if (null == d ? void 0 : d.cancel) {
                        that.execDeleteAddress(
                            {
                                deleteAddressId: t,
                                deleteIndex: i
                            },
                            (d) => {
                                if (d) {
                                    that.editAddressModule.hide();
                                    if (t === that.choosedId) {
                                        that.s({
                                            choosedId: ''
                                        }),
                                            s.J.trigger(126, ''),
                                            s.w
                                                .setStorage({
                                                    key: '12',
                                                    data: ''
                                                })
                                                .catch(s.e);
                                    }
                                }
                            }
                        );
                    }
                }
            );
        }),
        handleSearch(d) {
            var { value: e } = (0, s.g)(d);
            this.s({
                searchValue: e
            });
            e
                ? this.s({
                      addresses: A(this.localAddressList, e)
                  })
                : this.s({
                      addresses: this.localAddressList
                  });
        },
        YY: function () {
            var that = this;
            return (0, s.A)(r.l, function (e) {
                that.s({
                    defaultAddressId: ((null == e ? void 0 : e.defaultAddressId) || '') + ''
                });
                that.Y0();
            });
        },
        YZ(d) {
            var { defaultAddressId: e } = this;
            var { addressId: t } = (0, s.g)(d);
            var i = e && e === t ? '' : t;
            this.$click({
                page_el_sn: h.setDefaultbtn
            });
            this.setDefaultAddress(i);
        },
        setDefaultAddress: (0, s._)(function (d, t) {
            if (void 0 === d) {
                d = '';
            }
            if (void 0 === t) {
                t = false;
            }
            var i;
            var r;
            var a;
            var that = this;
            if (!that.defaultAddressSetting) {
                that.defaultAddressSetting = true;
                if (!t) {
                    that.$showLoading();
                }
                return (0, s.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, u),
                                {},
                                {
                                    noErrorToast: t,
                                    data: {
                                        defaultAddressVo: {
                                            defaultAddressId: d || null
                                        }
                                    }
                                }
                            )
                        )
                        .catch(s.e),
                    function (e) {
                        that.defaultAddressSetting = false;
                        if (!t) {
                            that.$hideLoading();
                        }
                        return (0, s.D)(function () {
                            if (null == e ? void 0 : e.result) {
                                return (0, s.D)(function () {
                                    if (d) {
                                        var e = null === (i = that.localAddressList) || void 0 === i ? void 0 : i.find((e) => e.address_id === d);
                                        that.s({
                                            defaultAddressExplainInfo: e,
                                            defaultAddressId: d
                                        });
                                        return (0, s.f)(
                                            null === (a = null === (r = that.zpSelectComponent('#default-addr-explain-modal')) || void 0 === r ? void 0 : r.showModal) ||
                                                void 0 === a
                                                ? void 0
                                                : a
                                                      .call(r, {
                                                          confirmText: '我知道了'
                                                      })
                                                      .catch(s.e),
                                            function () {
                                                that.YX(e);
                                            }
                                        );
                                    }
                                    that.s({
                                        defaultAddressId: ''
                                    });
                                });
                            }
                        });
                    }
                );
            }
        }),
        Y0() {
            var { defaultAddressId: d } = this;
            this.s({
                showDefaultAddressDeletedTip: !!d && !(this.localAddressList || []).find((e) => e.address_id === d)
            });
        },
        Y1: (0, s._)(function () {
            var that = this;
            return (0, s.f)(s.w.chooseAddress(), function (e) {
                var { userName: t, nationalCode: i, detailInfo: r, telNumber: a } = e || {};
                return (0, s.f)(
                    that
                        .$baseRequest({
                            url: '/api/origenes/address/weixin',
                            $e: true,
                            data: {
                                national_code: i,
                                address: r,
                                name: t,
                                mobile: a
                            }
                        })
                        .catch(
                            (0, s._)(function (e) {
                                var { errorMsg: i } = e || {};
                                return (0, s.f)(
                                    (0, s.aj)({
                                        title: i || '添加失败'
                                    }),
                                    function () {
                                        that.editAddressModule.show({
                                            windowTitle: '添加新地址',
                                            curAddress: {
                                                address: r,
                                                mobile: a,
                                                name: t
                                            }
                                        });
                                    }
                                );
                            })
                        ),
                    function (e) {
                        if (null == e ? void 0 : e.address_id) {
                            that.$addNextShowCallback(() => {
                                that.$showToast({
                                    title: '添加成功'
                                });
                            });
                            var s = f(e);
                            that.s({
                                addresses: (that.addresses || []).concat(s)
                            });
                            that.updateLocalAddressList({
                                addAddress: s
                            });
                        }
                    }
                );
            });
        })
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
.gz2 {
    background-color: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    line-height: 34rpx;
    padding: 18rpx 24rpx;
}
.t7 {
    border-bottom: 1px solid #f4f4f4;
}
.item {
    background-color: #fff;
    margin-bottom: 24rpx;
    width: 100%;
}
.item .u5 {
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    color: #151516;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    line-height: 1;
    width: 84rpx;
}
.item .dd,
.item .u5 {
    align-items: center;
    display: flex;
}
.item .dd {
    padding: 28rpx 32rpx 30rpx;
}
.item .dd .bml {
    flex-grow: 1;
}
.item .dd .bml .j2 {
    font-size: 32rpx;
    font-weight: 700;
    line-height: 1;
}
.item .dd .bml .f4k {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 1;
    margin-left: 8rpx;
}
.item .dd .bml .e4i {
    color: #151516;
    font-size: 28rpx;
    line-height: 37rpx;
    margin: 16rpx 0-7rpx;
    word-break: break-all;
}
.item .dd .bml .f4l {
    color: #ff6722;
}
.item .dd .bml .f4l,
.item .dd .bml .f4m {
    font-size: 24rpx;
    line-height: 1;
    margin-top: 24rpx;
}
.item .dd .bml .f4m {
    color: #e02e24;
}
.item .dd .bnh {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/e515.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 48rpx;
    margin-left: 32rpx;
    width: 48rpx;
}
.item .dd .u5 {
    flex-shrink: 0;
    margin-left: 52rpx;
}
.item .f4o {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx 2rpx;
}
.item .f4o,
.item .f4o .left .dza {
    align-items: center;
    display: flex;
}
.item .f4o .left .dza .dl {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 1;
    margin-left: 16rpx;
}
.item .f4o .left .dza.h7 .dl {
    color: #07c160;
}
.item .f4o .right {
    align-items: center;
    display: flex;
}
.item .f4o .right .u5 {
    flex-shrink: 0;
}
.item .f4o .right .u5:not(:last-child) {
    margin-right: 16rpx;
}
.gz3 {
    background: #fff;
    border-top: 1px solid #f4f4f4;
    bottom: 0;
    padding: 24rpx;
    position: fixed;
    width: 100%;
    z-index: 999;
}
.gz3 .hk {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
    text-align: center;
    width: 100%;
}
.gz3 .hk.gz4 {
    background-color: #fff;
    border: 1px solid rgba(7, 193, 96, 0.5);
    color: var(--theme-color-green, #07c160);
    margin-top: 24rpx;
}
.gz3 .hk .dsy {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/38fd.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 38rpx;
    margin-right: 8rpx;
    width: 36rpx;
}
.gz5 .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    text-align: center;
}
.gz5 .gz6 {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-top: 32rpx;
    padding: 18rpx 24rpx;
}
.gz5 .gz6 .gz7 {
    display: flex;
    font-size: 26rpx;
    line-height: 38rpx;
}
.gz5 .gz6 .gz7:not(:last-child) {
    margin-bottom: 12rpx;
}
.gz5 .gz6 .gz7 .lj {
    color: #9c9c9c;
    flex-shrink: 0;
}
.gz5 .gz6 .gz7 .e0c {
    color: #151516;
    flex-grow: 1;
    margin-left: 16rpx;
    overflow: hidden;
    text-align: left;
    word-break: break-all;
}
</style>
