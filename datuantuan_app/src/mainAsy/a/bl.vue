<template>
    <view>
        <c overHeader @close="handleClose" :canBgClose="false" closeType="inner">
            <v class="gk">
                <v class="a7b" v-if="defaultAvatarList && salesTip">
                    <a :src="item" :vClass="'h ' + (index === 0 ? 'a7c' : '')" v-for="(item, index) in defaultAvatarList" :key="index"></a>
                    <v class="d4">{{ salesTip }}</v>
                </v>
                <v class="t">
                    订单将在
                    <cx @end="end" :endTime="payTimeout" externalClass="kd"></cx>
                    后关闭
                </v>
                <v @tap.native="af1" class="a61">
                    <block v-if="subOrderList.length === 1">
                        <v class="a63" v-for="(goods, index) in subOrderList" :key="index">
                            <a mode="aspectFill" resizeWidth="390" :src="goods.thumbUrl" vClass="m4"></a>

                            <v class="right">
                                <v class="j2">{{ goods.goodsName }}</v>
                                <v class="ahc">{{ goods.goodsSpecification }}</v>
                                <v class="y5">
                                    共{{ goodsNumber }}件，需支付
                                    <text class="a62">￥</text>
                                    <text class="g5">{{ orderAmount }}</text>
                                </v>
                            </v>
                        </v>
                    </block>
                    <block v-else>
                        <scroll-view enableFlex scrollX class="amb">
                            <v class="a64" v-for="(goods, index) in subOrderList" :key="index">
                                <a mode="aspectFill" resizeWidth="390" :src="goods.thumbUrl" vClass="m4"></a>

                                <v class="j2">{{ goods.goodsName }}</v>

                                <v class="y5">+{{ goods.goodsNumber }}件</v>
                            </v>
                            <v class="amc"></v>
                        </scroll-view>
                        <v class="a65">
                            <v class="g5">
                                <text class="a62">￥</text>
                                <text class="g5">{{ orderAmount }}</text>
                            </v>
                            <v class="y5">共{{ goodsNumber }}件</v>
                        </v>
                    </block>
                </v>
                <v class="a66" v-if="receiverName || receiverMobile || address">
                    <a src="wx/5ea9" vClass="gp"></a>
                    <v :class="'right d4 ' + (isMention ? 'a7a' : '')">
                        <v v-if="receiverName || receiverMobile">
                            {{ receiverName }}
                            <text class="a6_">{{ receiverMobile }}</text>
                        </v>
                        <v class="a67" v-if="address">
                            <text class="a6-" v-if="isMention">自提点</text>
                            <v :class="'a68 ' + (isMention ? 'a69' : '')">{{ address }}</v>
                        </v>
                    </v>
                </v>
                <v @tap.native="handlePay" class="btn">去支付</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import cx from '../../e/0/a';
import a from '../../e/bv/e';
var e = require('../../c');
var t = 4959375;
(0, e.p)({
    p: {
        order: [
            3,
            {},
            function (e) {
                this.initData(e);
            }
        ]
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
        }
    },
    m: {
        initData(i) {
            var {
                parentOrderSn: r,
                activityNo: s,
                payTimeout: a,
                goodsNumber: o,
                receiverName: n,
                receiverMobile: c,
                selfPickUpSiteName: d,
                expressType: l,
                orderAmount: p,
                subOrderList: h = []
            } = i || {};
            var m = i.receiverAddressProvince + i.receiverAddressCity + i.receiverAddressDistrict + i.receiverAddressDetail;
            if (l === e.bE.mention) {
                m = d;
            }
            this.s({
                payTimeout: a,
                subOrderList: h,
                orderAmount: e.N.price(p, 100),
                goodsNumber: o,
                isMention: l === e.bE.mention,
                receiverName: n,
                receiverMobile: c,
                address: m,
                parentOrderSn: r,
                collectionActivityNo: s
            });
            if (r) {
                this.$impr({
                    page_el_sn: t
                });
            }
            (0, e.fa)({
                data: {
                    collectionActivityNo: s
                }
            })
                .then((e) => {
                    var { defaultAvatarList: t, salesTip: i } = e.result || {};
                    this.s({
                        defaultAvatarList: t,
                        salesTip: i
                    });
                })
                .catch(e.e);
        },
        handleClose() {
            this.t('close');
        },
        handlePay() {
            this._af2(1);
        },
        af1() {
            this._af2();
        },
        _af2(i) {
            this.t('close');
            this.$click({
                page_el_sn: t
            });
            (0, e.O)({
                url: e.L.toPayOrderDetail,
                params: {
                    order_sn: this.parentOrderSn,
                    pull_up_pay: i
                }
            });
        },
        end() {
            this.t('close');
            (0, e.h)({
                title: '订单已过期，请重新下单'
            });
        }
    }
});
</script>
<style>
.gk {
    background-color: #fff;
    border-radius: 16rpx;
    padding: 48rpx 32rpx;
    position: relative;
    width: 580rpx;
}
.gk .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 34rpx;
    text-align: center;
}
.gk .t .kd {
    color: #ff6722;
    font-size: 34rpx;
}
.gk .a61 {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    margin-top: 40rpx;
    overflow: hidden;
    padding: 16rpx 0 16rpx 16rpx;
    position: relative;
}
.gk .a61 .a62 {
    font-size: 18rpx;
    line-height: 18rpx;
}
.gk .a61 .a62,
.gk .a61 .g5 {
    color: #ff6722;
    font-family: ktt-number;
    font-weight: 700;
}
.gk .a61 .g5 {
    font-size: 28rpx;
    line-height: 28rpx;
}
.gk .a61 .a63 {
    display: flex;
    font-size: 0;
}
.gk .a61 .a63 .m4 {
    border-radius: 4rpx;
    height: 130rpx;
    width: 130rpx;
}
.gk .a61 .a63 .right {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    margin-left: 20rpx;
    margin-right: 16rpx;
    padding: 8rpx 0;
    width: 330rpx;
}
.gk .a61 .a63 .right .j2 {
    color: #151516;
    font-size: 28rpx;
    line-height: 28rpx;
}
.gk .a61 .a63 .right .ahc,
.gk .a61 .a63 .right .j2 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gk .a61 .a63 .right .ahc {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 58rpx;
}
.gk .a61 .a63 .right .y5 {
    color: #58595b;
    font-size: 26rpx;
    line-height: 26rpx;
}
.gk .a61 .amb {
    display: flex;
    height: 190rpx;
}
.gk .a61 .a64 {
    align-items: center;
    display: flex;
    flex-direction: column;
    font-size: 0;
    margin-right: 16rpx;
}
.gk .a61 .a64 .m4 {
    border-radius: 4rpx;
    height: 120rpx;
    width: 120rpx;
}
.gk .a61 .a64 .j2 {
    color: #151516;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-top: 12rpx;
    max-width: 116rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gk .a61 .a64 .y5 {
    color: #58595b;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-top: 8rpx;
}
.gk .a61 .amc {
    padding-right: 120rpx;
}
.gk .a61 .a65 {
    align-items: flex-end;
    background-color: hsla(0, 0%, 97%, 0.9);
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 0 16rpx;
    position: absolute;
    right: 0;
    top: 0;
}
.gk .a61 .a65 .g5 {
    margin-top: 38rpx;
}
.gk .a61 .a65 .y5 {
    color: #58595b;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-top: 10rpx;
}
.gk .a66 {
    align-items: center;
    display: flex;
    margin-top: 24rpx;
}
.gk .a66 .gp {
    height: 44rpx;
    margin-right: 8rpx;
    width: 44rpx;
}
.gk .a66 .d4 {
    color: #58595b;
    font-size: 26rpx;
    line-height: 42rpx;
}
.gk .a66 .a67 {
    display: flex;
}
.gk .a66 .a68 {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gk .a66 .a69 {
    max-width: 366rpx;
}
.gk .a66 .a6_ {
    margin-left: 16rpx;
}
.gk .a66 .a6- {
    font-weight: 700;
    margin-right: 16rpx;
}
.gk .a66 .right {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
    width: 464rpx;
}
.gk .a66 .a7a {
    flex-direction: column-reverse;
}
.gk .btn {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    margin-top: 32rpx;
    text-align: center;
    width: 516rpx;
}
.gk .a7b {
    align-items: center;
    background: rgba(0, 0, 0, 0.4);
    border-radius: 32rpx;
    display: flex;
    height: 64rpx;
    left: 0;
    position: absolute;
    top: -88rpx;
    transform: translateX(50%);
}
.gk .a7b .h {
    border-radius: 24rpx;
    height: 48rpx;
    margin-left: -24rpx;
    width: 48rpx;
}
.gk .a7b .a7c,
.gk .a7b .d4 {
    margin-left: 8rpx;
}
.gk .a7b .d4 {
    color: #fff;
    font-size: 24rpx;
    margin-right: 16rpx;
}
</style>
