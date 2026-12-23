<template>
    <view>
        <p overHeader slow @close="close" :show="show" title="发起推单">
            <v class="h58" slot="body">
                <v class="dd">
                    <v class="f9d" v-if="supplierUserInfo">
                        <v class="h59">当前供货商</v>
                        <v class="e11">
                            <v class="alv">
                                <j externalClass="g3" mode="aspectFill" :src="supplierUserInfo.avatar"></j>
                            </v>
                            <v class="fu7">{{ supplierUserInfo.nickName }}</v>
                        </v>
                    </v>
                    <v class="h5-">
                        <v class="lj">
                            跟团号
                            <text class="h6a">(上次采购至跟团号{{ lastParticipateNo }})</text>
                        </v>
                        <v class="ap0">
                            <v class="b56">
                                <input @blur="oX" @input="Xz" class="h6b" maxlength="20" placeholder="" placeholderClass="c" type="number" :value="startOrderSn" />
                            </v>
                            <v class="h6c"></v>
                            <v class="b56">
                                <input @blur="oX" @input="XA" class="h6b" maxlength="20" placeholder="最新跟团号" placeholderClass="c" type="number" :value="endOrderSn" />
                            </v>
                        </v>
                        <v class="ecr">以下状态订单将不会生成采购订单（已推单/已发货/已核销/已取消/售后中）</v>
                    </v>
                </v>
                <v class="s-">
                    <v @tap.native.stop.prevent="Xy" class="h6d">生成采购单</v>
                    <t></t>
                </v>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import j from '../../../../e/b6/b';
import __wtu_imp_t from '../../../../e/b4/a/a';
import a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/w');
var t = require('../../../../c');
var s = require('../../../c');
var r = {
    url: '/api/purchase/order/push',
    $c: true,
    $s: true
};
var i = {
    url: '/api/purchase/order/push/push_progress',
    $c: true,
    $s: true
};
(0, t.p)({
    p: {
        activityNo: String
    },
    d: {
        show: false,
        lastParticipateNo: 0,
        startOrderSn: 1,
        endOrderSn: null,
        supplierUserInfo: null
    },
    timer: 0,
    pushProgressCheckTime: 0,
    lifetimes: {
        attached() {
            var { activityNo: r } = this;
            this.$showLoading({
                title: '加载中'
            });
            this.$baseRequest(
                e(
                    e({}, s.d4),
                    {},
                    {
                        data: {
                            activityNoList: [r]
                        }
                    }
                )
            )
                .then((e) => {
                    this.$hideLoading();
                    var s = (0, t.k)(e, 'result.purchasedActivityInfo.0');
                    if (s) {
                        var { participateNoMax: r, supplierUserInfo: i } = s;
                        this.s({
                            lastParticipateNo: r,
                            startOrderSn: r + 1,
                            supplierUserInfo: i
                        });
                    }
                })
                .catch(() => {
                    this.$hideLoading();
                });
            this.s({
                show: true
            });
        }
    },
    m: {
        close() {
            this.t('close');
        },
        Xy() {
            var { startOrderSn: e, endOrderSn: t } = this;
            if (t && t < e) {
                this.$showToast({
                    title: '结束跟团号需大于起始跟团号'
                });
            } else {
                this.$click({
                    page_el_sn: 5564828
                });
                this.createPushOrder();
            }
        },
        createPushOrder: (0, t._)(function () {
            var that = this;
            var { supplierUserInfo: i } = that;
            if (null == i ? void 0 : i.userNo) {
                that.$showLoading({
                    title: '准备推单'
                });
                return (0, t.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, r),
                                {},
                                {
                                    data: that.getPayInfoSupplierRequest(0)
                                }
                            )
                        )
                        .catch(t.e),
                    function (e) {
                        var { result: r } = e || {};
                        return (0, t.d)(
                            function () {
                                if (r && r.ticketId) {
                                    that.pushProgressCheckTime = 0;
                                    return (0, t.f)(that.checkPushSyncProgress(r.ticketId), function (e) {
                                        r = e;
                                    });
                                }
                            },
                            function () {
                                r && 1 === r.status
                                    ? (that.$hideLoading(), that.openPushSuccessDialog())
                                    : (that.$hideLoading(),
                                      r &&
                                          that.$showToast({
                                              title: r.errorMsg || '推单生成中，稍后可在采购订单列表查看'
                                          }));
                                that.close();
                            }
                        );
                    }
                );
            }
        }),
        checkPushSyncProgress: (0, t._)(function (s) {
            var that = this;
            that.$showLoading({
                title: '推单中'
            });
            return (0, t.f)((0, t.cP)(500), function () {
                that.pushProgressCheckTime++;
                return (0, t.f)(
                    that
                        .$baseRequest(
                            e(
                                e({}, i),
                                {},
                                {
                                    data: {
                                        ticketId: s
                                    }
                                }
                            )
                        )
                        .catch(t.e),
                    function (e) {
                        var { result: t } = e || {};
                        return t && 0 === t.status && t.ticketId && that.pushProgressCheckTime < 30 ? that.checkPushSyncProgress(t.ticketId) : t;
                    }
                );
            });
        }),
        openPushSuccessDialog() {
            this.t('success');
        },
        getPayInfoSupplierRequest(e) {
            var { activityNo: t, startOrderSn: s, endOrderSn: r, supplierUserInfo: i } = this;
            return {
                supplierUserNo: null == i ? void 0 : i.userNo,
                purchasePayInfoSupplierRequest: {
                    supplierUserNo: null == i ? void 0 : i.userNo,
                    activityNodeRequestList: [
                        {
                            activityNo: t,
                            supplyParticipateNoLow: s,
                            supplyParticipateNoHigh: r
                        }
                    ]
                },
                purchaseType: e
            };
        },
        Xz(e) {
            var t = parseInt(e.detail.value);
            this.s({
                startOrderSn: t || ''
            });
        },
        XA(e) {
            var t = parseInt(e.detail.value);
            this.s({
                endOrderSn: t || ''
            });
        },
        oX() {
            this.$click({
                page_el_sn: 5564827
            });
        }
    }
});
</script>
<style>
.h58 {
    background-color: #fff;
    padding-bottom: 68rpx;
}
.h58 .dd {
    height: 500rpx;
    padding-left: 32rpx;
}
.h58 .dd .f9d {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding-bottom: 32rpx;
    padding-right: 32rpx;
    padding-top: 32rpx;
}
.h58 .dd .f9d .h59 {
    color: #58595b;
    font-size: 26rpx;
    margin-bottom: 14rpx;
}
.h58 .dd .f9d .e11 {
    align-items: center;
    display: flex;
}
.h58 .dd .f9d .e11 .alv {
    flex-shrink: 0;
}
.h58 .dd .f9d .e11 .alv,
.h58 .dd .f9d .e11 .alv .g3 {
    border-radius: 8rpx;
    height: 48rpx;
    overflow: hidden;
    width: 48rpx;
}
.h58 .dd .f9d .e11 .fu7 {
    color: #181818;
    flex: 1;
    font-size: 28rpx;
    margin-left: 12rpx;
    margin-right: 12rpx;
}
.h58 .dd .h5- {
    padding-bottom: 32rpx;
    padding-right: 32rpx;
    padding-top: 32rpx;
}
.h58 .dd .h5- .lj {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
}
.h58 .dd .h5- .lj .h6a {
    color: #9c9c9c;
    font-size: 26rpx;
    margin-left: 6rpx;
}
.h58 .dd .h5- .ap0 {
    align-items: center;
    display: flex;
    margin-bottom: 24rpx;
    margin-top: 24rpx;
}
.h58 .dd .h5- .ap0 .b56 {
    align-items: center;
    background: #f8f8f8;
    border-radius: 8rpx;
    display: flex;
    height: 64rpx;
    justify-content: center;
    width: 300rpx;
}
.h58 .dd .h5- .ap0 .b56 .h6b {
    text-align: center;
    width: auto;
}
.h58 .dd .h5- .ap0 .h6c {
    background: #9c9c9c;
    height: 1px;
    margin: 0 32rpx;
    width: 20rpx;
}
.h58 .dd .h5- .ecr {
    color: #9c9c9c;
    font-size: 26rpx;
}
.h58 .s- {
    padding: 24rpx 24rpx 0;
}
.h58 .h6d {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin: 0 auto;
    width: 100%;
}
.c {
    color: #151516;
    font-size: 28rpx;
}
</style>
