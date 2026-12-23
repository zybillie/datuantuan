<template>
    <view>
        <r style="display: contents">
            <el usePlace title="退货地址"></el>
            <v class="gil">
                <v class="gim">
                    <v class="t">团员需将退货商品寄到以下地址</v>
                    <v @tap.native.stop.prevent="chooseAddress" class="bml" v-if="returnAddress && returnAddress.addressId">
                        <v class="left">
                            <v class="gin">
                                <text class="j2">{{ returnAddress.name }}</text>
                                <text class="f4k">{{ returnAddress.mobile }}</text>
                            </v>
                            <v class="gio">{{ returnAddress.addressDetail }}</v>
                            <v class="gip" v-if="activityLastUsedAddrId === returnAddress.addressId">此团购上次使用</v>
                        </v>
                        <v class="right">
                            <v class="ev"></v>
                        </v>
                    </v>
                    <v class="giq" v-else>
                        <v class="left">退货地址</v>
                        <v @tap.native.stop.prevent="chooseAddress" class="right">
                            <v class="gir">去选择</v>
                            <v class="ev lz"></v>
                        </v>
                    </v>
                </v>
                <v class="ggs">
                    <v class="azl">
                        <v class="d4">退款留言</v>
                        <v class="gis">{{ refundDesc.length }}/100</v>
                    </v>
                    <v class="git">
                        <textarea
                            autoHeight
                            disableDefaultPadding
                            @input="handleTextareaInput"
                            class="giv"
                            :maxlength="100"
                            placeholder="请填写退货留言，团员可见"
                            :value="refundDesc"
                            v-if="!pagePopupVisible"
                        ></textarea>
                    </v>
                </v>
                <v class="s-">
                    <v class="d_w">
                        <v @tap.native="handleSubmit" class="aa">确认</v>
                    </v>
                    <t></t>
                </v>
            </v>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/w');
var s = require('../../../c');
require('../../../n/bh/a');
var t = require('../../$/a5');
var r = require('../../c');
(0, t.p)({
    pageProperties: r.U,
    data: {
        orderSn: '',
        returnAddress: {},
        refundDesc: '',
        activityLastUsedAddrId: ''
    },
    hasSubmit: false,
    onSignIn() {
        var { order_sn: e } = this.$query;
        this.setData({
            orderSn: e
        });
        this.getLastAddress();
    },
    getLastAddress: (0, s._)(function () {
        var that = this;
        return (0, s.G)(
            (0, s.o)(function () {
                return (0, s.f)(
                    that.$baseRequest(
                        e(
                            e({}, r.V),
                            {},
                            {
                                data: {
                                    parentOrderSn: that.orderSn
                                }
                            }
                        )
                    ),
                    function (a) {
                        var d = (0, s.k)(a, 'result.addressId');
                        return (0, s.d)(
                            function () {
                                if (d) {
                                    return (0, s.f)(
                                        that.$baseRequest(
                                            e(
                                                e({}, r.W),
                                                {},
                                                {
                                                    data: {
                                                        addressId: d
                                                    }
                                                }
                                            )
                                        ),
                                        function (e) {
                                            if (e && e.result && e.result.addressId) {
                                                var s = e.result;
                                                s.addressDetail = s.provinceName + (s.cityName === s.provinceName ? '' : s.cityName) + s.districtName + s.address;
                                                that.setData({
                                                    returnAddress: s
                                                });
                                            }
                                        }
                                    );
                                }
                            },
                            function () {
                                if (d && 1 === (0, s.k)(a, 'result.source')) {
                                    that.setData({
                                        activityLastUsedAddrId: d
                                    });
                                }
                            }
                        );
                    }
                );
            }, s.q)
        );
    }),
    chooseAddress() {
        this.$eventChannel.once(244, (e) => {
            this.setData({
                returnAddress: e
            });
        });
        var { returnAddress: e, activityLastUsedAddrId: t } = this;
        var r = e && e.addressId;
        (0, s.O)({
            url: s.L.addressManage,
            params: {
                address_id: r,
                activity_last_used_addr_id: t
            }
        });
    },
    handleTextareaInput(e) {
        var t = (0, s.g)(e, 'value') || '';
        this.setData({
            refundDesc: t
        });
    },
    handleSubmit() {
        var { returnAddress: t, refundDesc: a, orderSn: d } = this;
        var i = t && t.addressId;
        i
            ? this.hasSubmit ||
              ((this.hasSubmit = true),
              this.$baseRequest(
                  e(
                      e({}, r.X),
                      {},
                      {
                          data: {
                              parentOrderSn: d,
                              afterSalesBizSn: d,
                              addressId: i,
                              operationDesc: a
                          }
                      }
                  )
              )
                  .then((e) => {
                      if (e && e.success) {
                          this.$showToast({
                              title: '同意退货成功'
                          });
                          setTimeout(() => {
                              (0, s.dy)();
                          }, 1000);
                      }
                  })
                  .catch(() => {
                      this.hasSubmit = false;
                  }))
            : this.$showToast({
                  title: '请选择退货地址'
              });
    }
});
</script>
<style>
.gil {
    line-height: 1;
}
.gil .gim {
    background-color: #fff;
    margin-bottom: 24rpx;
}
.gil .gim .t {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    font-size: 32rpx;
    font-weight: 700;
    height: 96rpx;
    padding: 0 32rpx;
}
.gil .gim .bml,
.gil .gim .t {
    align-items: center;
    color: #151516;
    display: flex;
}
.gil .gim .bml {
    font-size: 30rpx;
    justify-content: space-between;
    padding: 32rpx;
}
.gil .gim .bml .left .gin .j2 {
    color: #151516;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
    margin-right: 12rpx;
}
.gil .gim .bml .left .gin .f4k {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 1;
}
.gil .gim .bml .left .gio {
    color: #58595b;
    font-size: 28rpx;
    line-height: 36rpx;
    margin-top: 8rpx;
}
.gil .gim .bml .left .gip {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.4);
    border-radius: 4rpx;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 24rpx;
    height: 32rpx;
    justify-content: center;
    line-height: 1;
    margin-top: 12rpx;
    width: 182rpx;
}
.gil .gim .bml .right {
    flex-shrink: 0;
}
.gil .gim .bml .right .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 66rpx;
    margin-left: 34rpx;
    width: 33rpx;
}
.gil .gim .giq {
    align-items: center;
    display: flex;
    font-size: 30rpx;
    justify-content: space-between;
    padding: 40rpx 32rpx;
}
.gil .gim .giq .left {
    color: #58595b;
}
.gil .gim .giq .right {
    align-items: center;
    display: flex;
}
.gil .gim .giq .right .gir {
    color: var(--theme-color-green, #07c160);
}
.gil .gim .giq .right .ev {
    margin-left: 8rpx;
}
.gil .ggs {
    background-color: #fff;
    margin-bottom: 24rpx;
}
.gil .ggs .azl {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    height: 104rpx;
    padding: 0 32rpx;
}
.gil .ggs .azl .gis {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    margin-left: 16rpx;
}
.gil .ggs .git {
    border-radius: 12rpx;
    min-height: 156rpx;
    padding: 32rpx;
    position: relative;
}
.gil .ggs .giv {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    min-height: 200rpx;
    width: 100%;
}
.gil .s- {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    height: auto;
    left: 0;
    position: fixed;
    right: 0;
    text-align: center;
}
.gil .s- .d_w {
    display: flex;
}
.gil .s- .aa {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
    flex: 1;
    font-size: 34rpx;
    height: 108rpx;
    line-height: 108rpx;
}
.ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    height: 26rpx;
    width: 26rpx;
}
.ev.lz {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c6d4.png.slim.png');
    height: 24rpx;
    width: 16rpx;
}
</style>
