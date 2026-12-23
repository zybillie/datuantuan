<template>
    <view>
        <v class="ads">
            <gk showActivity @onTapWrap="en" :helpSellName="item.helpSellNickname" :item="item"></gk>
            <gl @onTapWrap="en" :ignoreEmoji="$gray.orderListIgnoreEmoji" :item="item"></gl>
            <v class="bml">
                <v class="gf8">
                    <g externalClass="h63" src="https://promotion.pddpic.com/promo/ktt/wx/414e.png.slim.png"></g>
                    <text class="j" v-if="item.receiverName">{{ item.receiverName }}</text>
                    <text
                        @tap="parseEventDynamicCode($event, canCallPhone && item.isRealReceiveInfo ? 'call' : '')"
                        class="a6_"
                        :data-phone="item.receiverMobile"
                        v-if="item.receiverMobile"
                    >
                        {{ item.receiverMobile }}
                    </text>
                    <text class="h64" v-if="item.customModifyAddress.applyModifyAddressStatus === 1">已通过</text>
                    <v class="h64 h65" v-else-if="item.customModifyAddress.applyModifyAddressStatus === 2">已驳回</v>
                </v>
                <v class="gio">{{ item.receiveAddress }}</v>
                <v class="aj1">
                    <v class="am2"></v>
                    <v
                        @tap.native="toggleRealReceiveInfo($event, { index })"
                        :class="'aj2 ' + (item.isRealReceiveInfo ? 'aj3' : '')"
                        :data-index="index"
                        v-if="operationControl.showPrivateBtn"
                    ></v>
                    <v @tap.native="of" class="aj4"></v>
                </v>
            </v>
            <v class="h66" v-if="item.customModifyAddress.applyModifyAddressStatus === 0">
                <v class="review-desc">团员申请修改收货地址，请及时审核</v>
                <v @tap.native="handleModifyAddress" class="ctc">审核</v>
            </v>
        </v>
    </view>
</template>

<script>
import gk from '../../../../e/x/a/f/c/a';
import gl from '../../../../e/x/a/f/b/a';
import g from '../../../../e/bz/d';
import a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/w');
var i = require('../../../../c');
(0, i.p)({
    p: {
        item: [3, {}],
        index: [1, 0],
        ignoreEmoji: [2, false]
    },
    d: {
        operationControl: {}
    },
    realLoading: false,
    lifetimes: {
        attached() {
            this.Wd();
        }
    },
    m: {
        Wd() {
            var { item: e } = this;
            var t = (0, i.jB)({
                item: e
            });
            this.s({
                operationControl: t
            });
        },
        of() {
            var { item: e, operationControl: t } = this;
            (0, i.P)({
                data: (0, i.dj)(e, t.showReceiveAddress)
            });
        },
        toggleRealReceiveInfo: (0, i._)(function () {
            var that = this;
            var { item: r, index: a } = that;
            var { parentOrderSn: d, isRealReceiveInfo: s } = r || {};
            if (d && !that.realLoading) {
                return s
                    ? (that.t('toggleRealReceiveInfo', {
                          isRealReceiveInfo: false,
                          privateInfo: that.item.privateInfo,
                          index: a
                      }),
                      true)
                    : ((that.realLoading = true),
                      (0, i.f)(
                          that
                              .$baseRequest(
                                  e(
                                      e({}, i.dn),
                                      {},
                                      {
                                          data: {
                                              parentOrderSn: d,
                                              bizCode: 1,
                                              sceneCode: 10010
                                          }
                                      }
                                  )
                              )
                              .catch(i.e),
                          function (r) {
                              that.realLoading = false;
                              if (null == r ? void 0 : r.result) {
                                  var { isCustom: d, receiverName: s = '', receiverMobile: o = '', receiverAddressDetail: n = '', receiverAddress: l = '' } = r.result;
                                  var c = d
                                      ? {
                                            customList: (that.item.customList || []).map((t) => {
                                                var r = t.value;
                                                t.type === i.bF.PHONE ? (r = o) : t.type === i.bF.ADDRESS ? (r = l) : t.type === i.bF.USER_NAME && (r = s);
                                                return e(
                                                    e({}, t),
                                                    {},
                                                    {
                                                        value: r
                                                    }
                                                );
                                            })
                                        }
                                      : {
                                            receiverName: s,
                                            receiverMobile: o,
                                            receiverAddressDetail: n,
                                            receiveAddress: l
                                        };
                                  that.t('toggleRealReceiveInfo', {
                                      isRealReceiveInfo: true,
                                      realInfo: c,
                                      privateInfo: {
                                          customList: that.item.customList,
                                          receiverName: that.item.receiverName,
                                          receiverMobile: that.item.receiverMobile,
                                          receiverAddressDetail: that.item.receiverAddressDetail,
                                          receiveAddress: that.item.receiveAddress
                                      },
                                      index: a
                                  });
                                  return true;
                              }
                          }
                      ));
            }
        }),
        handleModifyAddress() {
            this.t('handleModifyAddress', {
                orderItem: this.item
            });
        },
        en(t) {
            var r = (0, i.g)(t, 'params') || {};
            var { item: a, index: d } = this;
            var { parentOrderSn: s } = this.item;
            (0, i.O)({
                url: i.L.orderDetailB,
                params: e(
                    {
                        order_sn: s
                    },
                    r
                )
            });
            if (this.$addNextShowCallback) {
                this.$addNextShowCallback(() => {
                    this.t('updateListItem', {
                        item: a,
                        index: d
                    });
                });
            }
        }
    }
});
</script>
<style>
.ads {
    background: #fff;
    border-radius: 16rpx;
    margin: 16rpx auto 0;
    padding: 24rpx;
    width: 702rpx;
}
.bml {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-top: 24rpx;
    padding: 28rpx 24rpx 32rpx;
    position: relative;
    width: 654rpx;
}
.bml .gf8 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 26rpx;
    line-height: 34rpx;
}
.bml .gf8 .h63 {
    height: 34rpx;
    width: 34rpx;
}
.bml .gf8 .j {
    margin-left: 8rpx;
    max-width: 220rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bml .gf8 .a6_,
.bml .gf8 .h64 {
    flex-shrink: 0;
    margin-left: 8rpx;
}
.bml .gf8 .h64 {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.4);
    border-radius: 4rpx;
    color: var(--theme-color-green, #07c160);
    display: inline-flex;
    font-size: 24rpx;
    height: 32rpx;
    justify-content: center;
    line-height: 32rpx;
    width: 88rpx;
}
.bml .gf8 .h64.h65 {
    border: 1px solid rgba(255, 103, 34, 0.4);
    color: #ff6722;
}
.bml .gio {
    color: #58595b;
    font-size: 26rpx;
    line-height: 34rpx;
    margin-top: 12rpx;
    word-break: break-all;
}
.bml .aj1 {
    align-items: center;
    display: inline-flex;
    position: absolute;
    right: 24rpx;
    top: 30rpx;
}
.bml .aj1 .am2 {
    background: rgba(0, 0, 0, 0.04);
    height: 26rpx;
    width: 2rpx;
}
.bml .aj1 .aj2 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b545.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 34rpx;
    margin-left: 24rpx;
    position: relative;
    width: 34rpx;
}
.bml .aj1 .aj2::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 16rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.bml .aj1 .aj2.aj3 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/80f8.png.slim.png');
}
.bml .aj1 .aj2.aj3,
.bml .aj1 .aj4 {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 34rpx;
    width: 34rpx;
}
.bml .aj1 .aj4 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7b59.png.slim.png');
    margin-left: 32rpx;
}
.h66 {
    color: #ff6722;
    font-size: 26rpx;
    justify-content: space-between;
    line-height: 1;
    margin-top: 24rpx;
}
.h66,
.h66 .ctc {
    align-items: center;
    display: flex;
}
.h66 .ctc {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    width: 120rpx;
}
</style>
