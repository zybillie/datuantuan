<template>
    <view>
        <v class="fhn">
            <v class="adq">
                <v class="gf4 apx">
                    <v class="gf5">
                        跟团号：
                        <text class="gfm">{{ info.participateNo }}</text>
                    </v>
                    <c0 :status="info.aggregateStatus"></c0>
                </v>
                <v class="dy">
                    <bv :avatarUrl="info.avatar" externalClass="h" :userNo="info.userNo"></bv>
                    <v class="j2">{{ info.nickName }}</v>
                    <v class="ado" :style="'background-image: url(' + imgUtil.getCDNImgURL(info.vipTagImg) + ');'" v-if="info.vipTagImg"></v>
                </v>
                <v @tap.native="handleViewActivity" class="gfn" v-if="canForwardActivity">
                    <v class="gfo">{{ info.activityTitle }}</v>
                    <v class="ely">
                        查看
                        <v class="gp"></v>
                    </v>
                </v>
                <v class="ach">
                    <v
                        @tap.native="
                            handleSelect($event, {
                                active: item.cancelStatus !== suborderCancelStatus.CANCELLED,
                                canVerify: info.canVerify,
                                forbidVerifyMessage: info.forbidVerifyMessage,
                                value: item.subOrderSn
                            })
                        "
                        class="eh_"
                        :data-active="item.cancelStatus !== suborderCancelStatus.CANCELLED"
                        :data-can-verify="info.canVerify"
                        :data-forbid-verify-message="info.forbidVerifyMessage"
                        :data-value="item.subOrderSn"
                        v-for="(item, index) in info.subOrderList"
                        :key="index"
                    >
                        <v class="gfp">
                            <m :disabled="subOrderControlInfoMap[item.subOrderSn].chooseNumber === 0 || !info.canVerify" :select="controlInfo[item.subOrderSn]"></m>
                        </v>

                        <v :class="'d0 ' + (item.cancelStatus === suborderCancelStatus.CANCELLED ? 'ant' : '')">
                            <v>{{ item.goodsName }}{{ item.goodsSpecification ? '(' + item.goodsSpecification + ')' : '' }}</v>
                            <v class="z_">
                                <text class="gfr">+{{ item.goodsNumber }}件</text>
                                <text class="gfq" v-if="item.verificationText">({{ item.verificationText }})</text>
                            </v>
                        </v>

                        <v class="gg4" v-if="item.cancelStatus === suborderCancelStatus.CANCELLED">已取消</v>

                        <v v-else>
                            <v class="dl">本次核销数量</v>
                            <v @tap.native.stop.prevent="emptyFunction" class="gfs">
                                <v
                                    @tap.native.stop.prevent="agw($event, { value: item.subOrderSn })"
                                    :class="'gft aan ' + (subOrderControlInfoMap[item.subOrderSn].canDecrease ? '' : 'ab')"
                                    :data-value="item.subOrderSn"
                                ></v>
                                <v class="bn5">{{ subOrderControlInfoMap[item.subOrderSn].chooseNumber }}</v>
                                <v
                                    @tap.native.stop.prevent="handleAdd($event, { value: item.subOrderSn })"
                                    :class="'gft gfu ' + (subOrderControlInfoMap[item.subOrderSn].canIncrease ? '' : 'ab')"
                                    :data-value="item.subOrderSn"
                                ></v>
                            </v>
                        </v>
                    </v>
                </v>
                <v class="gfv">
                    <v class="gfw">
                        <v class="vz">
                            <text>商品总价</text>
                            <text>￥{{ info.goodsAmountStr }}</text>
                        </v>
                        <v class="vz an2" v-if="info.merchantFullReductionDiscount > 0">
                            <text>满减优惠</text>
                            <text>-￥{{ info.merchantFullReductionDiscountYuan }}</text>
                        </v>
                        <v class="vz an2" v-if="info.merchantMultiDiscount > 0">
                            <text>多件多折</text>
                            <text>-￥{{ info.merchantMultiDiscountYuan }}</text>
                        </v>
                        <v class="vz an2" v-if="info.merchantMemberDiscount > 0">
                            <v>
                                <text>会员折扣</text>
                                <text v-if="info.activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER">(帮卖团长承担)</text>
                            </v>
                            <text>-￥{{ info.merchantMemberDiscountYuan }}</text>
                        </v>
                        <v class="vz an2" v-if="info.merchantFirstOrderDiscountYuan > 0">
                            <v>
                                <text>新人立减</text>
                                <text v-if="info.activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER">(帮卖团长承担)</text>
                            </v>
                            <text>-￥{{ info.merchantFirstOrderDiscountYuan }}</text>
                        </v>
                        <v class="vz an2" v-if="info.merchantAssistOrderDiscount > 0">
                            <v>
                                <text>助力优惠</text>
                                <text v-if="info.activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER">(帮卖团长承担)</text>
                            </v>
                            <text>-￥{{ info.merchantAssistOrderDiscountYuan }}</text>
                        </v>
                        <v class="vz an2" v-if="info.merchantNoThresholdCoupon > 0">
                            <v>
                                <text>无门槛券</text>
                                <text v-if="info.activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER">(帮卖团长承担)</text>
                            </v>
                            <text>-￥{{ info.merchantNoThresholdCouponYuan }}</text>
                        </v>
                        <v class="vz an2" v-if="info.merchantFullReductionCoupon > 0">
                            <v>
                                <text>满减券</text>
                                <text v-if="info.activityType === ACTIVITY_TYPE.DISTRIBUTION_HELPER">(帮卖团长承担)</text>
                            </v>
                            <text>-￥{{ info.merchantFullReductionCouponYuan }}</text>
                        </v>
                        <v class="vz" v-if="info.shippingAmountStr > 0">
                            <text>运费</text>
                            <text>￥{{ info.shippingAmountStr }}</text>
                        </v>
                        <v class="vz" v-if="info.serviceAmountStr > 0">
                            <text>运费</text>
                            <text>￥{{ info.serviceAmountStr }}</text>
                        </v>
                    </v>
                    <v class="ej5">
                        <v class="alo">{{ info.payTimeStr }}</v>
                        <text class="vz">已团{{ info.subOrderList.length }}件</text>
                        <text class="_w a5d">合计</text>
                        <text class="_w a5d">¥{{ info.payAmountYuan }}</text>
                    </v>
                    <v class="gfx" v-if="info.platformDiscount > 0">含平台补贴{{ info.platformDiscountStr }}元</v>
                </v>
            </v>
            <v class="gf0" v-if="info.gameplayOrderGroupInfo">
                <v class="gf1">
                    <g externalClass="gf2" :src="item.avatar" v-for="(item, index) in info.gameplayOrderGroupInfo.joinGroupUsers" :key="index"></g>
                    <v class="ami" v-if="info.gameplayOrderGroupInfo.remainGroupNum > 0"></v>
                </v>
                <v class="gf3">
                    <block v-if="info.gameplayOrderGroupInfo.groupStatus === GROUP_BUY_ORDER_STATUS.ONGOING">还差{{ info.gameplayOrderGroupInfo.remainGroupNum }}人拼团成功</block>
                    <block v-else-if="info.gameplayOrderGroupInfo.groupStatus === GROUP_BUY_ORDER_STATUS.COMPLETED">拼团成功</block>
                    <block v-else-if="info.gameplayOrderGroupInfo.groupStatus === GROUP_BUY_ORDER_STATUS.EXPIRED">拼团失败</block>
                </v>
            </v>
            <v class="gfy">
                <gm
                    canCopyAddress
                    showSecretRemark
                    @showRemarkDialog="showRemarkDialog"
                    @toggleRealReceiveInfo="toggleRealReceiveInfo"
                    :canCallPhone="operationControl.canCallPhone"
                    :canEditRemark="operationControl.canEditRemark"
                    :item="info"
                    :showPrivateBtn="operationControl.showPrivateBtn"
                    :showReceiveAddress="operationControl.showReceiveAddress"
                ></gm>
            </v>
            <v class="btl" v-if="info && info.parentOrderSn && canOperate">
                <gr
                    @cancel="a_"
                    @processRefund="eD"
                    @refund="ep"
                    @showAfterSalesDetail="showAfterSalesDetail"
                    @toDetail="en"
                    :item="info"
                    :operationControl="operationControl"
                ></gr>
            </v>
            <v class="gfz">
                <tp isB :item="item"></tp>
            </v>
        </v>
        <ct
            @close="hideRemarkDialog"
            @submit="submitRemark"
            :businessRemarkMediaList="item.businessRemarkMediaList"
            :canEditPrivateRemark="operationControl.canEditPrivateRemark"
            :isModify="!!info.businessNote"
            :isSelectPrivateRemark="isSelectPrivateRemark"
            :privateRemark="item.secretRemark"
            :remark="info.businessNote"
            v-if="remarkDialogVisible"
        ></ct>
        <c7 @cancelAll="bg" @cancelSingle="bf" @hide="ba" v-if="chooseCancelDialogVisible"></c7>
        <c8 @close="be" @confirm="bb" :item="info" v-if="singleCancelDialogVisible"></c8>
        <gs @hide="eq" @refund="er" @refundAndCancel="es" v-if="chooseRefundDialogVisible"></gs>
        <c9 :afterFullRefund="cancelOrderDialogIsAfterFullRefund" @cancel="closeCancelOrderDialog" @confirm="handleCancelOrder" v-if="cancelOrderDialogVisible"></c9>
        <go @cancel="ev" @confirm="ey" v-if="confirmRefundDialogVisible"></go>
    </view>
</template>

<script>
import m from '../../../e/b4/c/a';
import ct from '../../../mainAsy/a/b8';
import gr from '../../../e/x/a/g/b';
import c9 from '../../../e/x/a/b/a';
import go from '../../../e/x/a/e/a';
import c7 from '../../../e/x/a/c/a';
import gs from '../../../e/x/a/d/a';
import c8 from '../../../mainAsy/a/ca';
import c0 from '../../../e/c0/a';
import tp from '../../$/du';
import bv from '../../../e/n/a';
import gm from '../../../e/x/a/f/d/a';
import g from '../../../e/bz/d';
import __wtu_imp_a from '../../../e/bv/e';
var e = require('../../../@babel/runtime/w');
var r = require('../../../c');
var t = require('../../$/hi');
var a = require('../../c');
var n = '明星团订单暂不支持核销';
(0, r.p)({
    b: [r.d1],
    p: {
        canForwardActivity: [2, false],
        info: [3, {}, function () {}],
        item: [
            3,
            {},
            function () {
                this.eo({
                    showCopy: false
                });
            }
        ],
        isSiteCommission: [
            2,
            false,
            function () {
                this.eo({
                    showCopy: false
                });
            }
        ],
        controlInfo: [
            3,
            {},
            function () {
                this.agv();
            }
        ],
        canOperate: [2, true]
    },
    d: {
        CUSTOM_TYPE: r.bF,
        ACTIVITY_TYPE: r.cm,
        VERIFICATIONSTATUS: t.V,
        chooseNumber: 0,
        suborderCancelStatus: r.d8,
        GROUP_BUY_ORDER_STATUS: r.ds,
        subOrderControlInfoMap: {}
    },
    attached() {
        this.agv();
    },
    m: {
        emptyFunction() {},
        call(e) {
            var { phone: r } = e.target.dataset;
            if (r) {
                uni.makePhoneCall({
                    phoneNumber: r
                });
            }
        },
        agv() {
            var { item: e } = this;
            var r = this.controlInfo || {};
            var t = e.subOrderList.reduce((e, t) => {
                var a = t.subOrderSn;
                var n = {};
                n.subOrderSn = a;
                n.chooseNumber = t.needVerificationNumber;
                if (r[a]) {
                    n.chooseNumber = r[a].chooseNumber;
                }
                if (t.verificationNumber) {
                    n.canDecrease = n.chooseNumber + t.verificationNumber > 0;
                } else {
                    n.canDecrease = n.chooseNumber > 1;
                }
                n.canIncrease = n.chooseNumber < t.needVerificationNumber;
                e[a] = n;
                return e;
            }, {});
            this.s({
                subOrderControlInfoMap: t
            });
        },
        handleViewActivity() {
            var { isHelpSellOrder: e, activityNo: t, displayType: a } = this.info;
            (0, r.bK)(t, {
                isSelf: !e,
                displayType: a
            });
        },
        handleSelect(e) {
            if ((0, r.g)(e, 'active')) {
                var { canVerify: t, forbidVerifyMessage: a } = e.currentTarget.dataset;
                if (t) {
                    var { item: o, subOrderControlInfoMap: i } = this;
                    var s = this.controlInfo || {};
                    var c = (0, r.g)(e, 'value');
                    var d = i[c].chooseNumber;
                    if (0 !== d) {
                        s[c]
                            ? delete s[c]
                            : (s[c] = {
                                  subOrderSn: c,
                                  chooseNumber: d
                              });
                        this.t('onSelectChange', {
                            selectOrderSn: o.parentOrderSn,
                            orderInfo: o,
                            orderSelectInfo: s
                        });
                    }
                } else {
                    this.$showToast({
                        title: a || n
                    });
                }
            }
        },
        agw(e) {
            var t = (0, r.g)(e, 'value');
            var { item: a, subOrderControlInfoMap: o } = this;
            if (a.canVerify) {
                var i = this.controlInfo || {};
                if (o[t].canDecrease) {
                    var s = o[t].chooseNumber - 1;
                    i[t] = {
                        subOrderSn: t,
                        chooseNumber: s
                    };
                    this.t('onSelectChange', {
                        selectOrderSn: a.parentOrderSn,
                        orderInfo: a,
                        orderSelectInfo: i
                    });
                }
            } else {
                this.$showToast({
                    title: a.forbidVerifyMessage || n
                });
            }
        },
        handleAdd(e) {
            var t = (0, r.g)(e, 'value');
            var { item: a, subOrderControlInfoMap: o } = this;
            if (a.canVerify) {
                var i = this.controlInfo || {};
                if (o[t].canIncrease) {
                    var s = o[t].chooseNumber + 1;
                    i[t] = {
                        subOrderSn: t,
                        chooseNumber: s
                    };
                    this.t('onSelectChange', {
                        selectOrderSn: a.parentOrderSn,
                        orderInfo: a,
                        orderSelectInfo: i
                    });
                }
            } else {
                this.$showToast({
                    title: a.forbidVerifyMessage || n
                });
            }
        },
        ahK: (0, r._)(function () {
            var that = this;
            var { info: a, isSiteCommission: n } = that;
            if (!n) {
                return (0, r.f)(that.fetchSingleOrderItem(a), function (r) {
                    that.t('onOrderInfoChange', {
                        value: e(e({}, a), r)
                    });
                });
            }
        }),
        updateListItem(e) {
            if (void 0 === e) {
                e = {};
            }
            this.ahK();
        },
        updateListItemWithData(r) {
            this.t('onOrderInfoChange', {
                value: e(e({}, this.info), r)
            });
        },
        fetchSingleOrderItem: (0, r._)(function (t) {
            var n = false;
            var { parentOrderSn: o } = t;
            return (0, r.n)(
                (0, r.o)(function () {
                    return (0, r.f)(
                        (0, r.b)(
                            e(
                                e({}, a.d),
                                {},
                                {
                                    data: {
                                        parentOrderSn: o,
                                        pageNumber: 1,
                                        pageSize: 1
                                    }
                                }
                            )
                        ),
                        function (e) {
                            var t = (e && e.result) || {};
                            var a = (t && t.list) || [];
                            if (a && a.length) {
                                var o = (0, r.cM)(a[0]);
                                n = true;
                                return o;
                            }
                        }
                    );
                }, r.q),
                function (e) {
                    return n ? e : {};
                }
            );
        }),
        previewPicture(e) {
            var { attachmentList: t = [] } = (0, r.g)(e);
            if (t.length > 0) {
                uni.previewImage({
                    current: t[0],
                    urls: t
                });
            }
        }
    }
});
</script>
<style>
.fhn {
    background-color: #fff;
    border-radius: 16rpx;
    color: #151516;
    font-size: 28rpx;
    line-height: 1;
    margin-bottom: 16rpx;
    overflow: hidden;
}
.fhn .apx {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    justify-content: space-between;
    padding: 24rpx;
}
.fhn .apx .gfm {
    color: #ff6722;
}
.fhn .dy {
    align-items: center;
    display: flex;
    line-height: 1;
    padding: 24rpx 24rpx 0;
}
.fhn .dy .h {
    border-radius: 8rpx;
    height: 64rpx;
    overflow: hidden;
    width: 64rpx;
}
.fhn .dy .j2 {
    line-height: normal;
    margin-left: 12rpx;
    max-width: 300rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fhn .dy .ado {
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-left: 6rpx;
    width: 58rpx;
}
.fhn .gfn {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    margin: 0 0 0 24rpx;
    padding: 32rpx 24rpx 32rpx 0;
    position: relative;
}
.fhn .gfn .gfo {
    max-width: 472rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fhn .gfn .ely {
    align-items: center;
    color: #9c9c9c;
    display: flex;
}
.fhn .gfn .gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ccb5.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 4rpx;
    width: 18rpx;
}
.fhn .ach {
    margin-top: 26rpx;
    padding: 0 24rpx;
    position: relative;
}
.fhn .ach::after {
    background-color: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    display: block;
    height: 1px;
    position: absolute;
    right: 0;
    width: 624rpx;
}
.fhn .ach .eh_ {
    display: flex;
    padding-bottom: 32rpx;
}
.fhn .ach .gfp {
    height: 36rpx;
    margin: 2rpx 16rpx 0 0;
    position: relative;
    width: 36rpx;
}
.fhn .ach .gfp::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 20rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.fhn .ach .d0 {
    flex: 1;
    flex-shrink: 0;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-right: 32rpx;
    width: 392rpx;
    word-break: break-all;
}
.fhn .ach .d0.ant {
    color: #9c9c9c;
}
.fhn .ach .z_ {
    align-items: center;
    display: flex;
    margin-top: 8rpx;
}
.fhn .ach .gfq {
    color: #9c9c9c;
    flex-shrink: 0;
    font-size: 24rpx;
    line-height: 1;
    margin-left: 8rpx;
}
.fhn .ach .gfr {
    flex-shrink: 0;
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
}
.fhn .ach .gfs {
    align-items: center;
    display: flex;
    position: relative;
}
.fhn .ach .bn5 {
    font-size: 30rpx;
    margin: 0 20rpx;
}
.fhn .ach .gft {
    background-repeat: no-repeat;
    background-size: 48rpx 44rpx;
    height: 44rpx;
    position: relative;
    width: 48rpx;
}
.fhn .ach .gft::after {
    box-sizing: initial;
    content: '';
    display: block;
    height: 100%;
    left: 50%;
    padding: 10rpx;
    position: absolute;
    top: 50%;
    transform: translate(-50%, -50%);
    width: 100%;
}
.fhn .ach .gft.aan {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/6967.png.slim.png');
    background-position: 100%;
}
.fhn .ach .gft.aan.ab {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4e46.png.slim.png');
}
.fhn .ach .gft.gfu {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2ac9.png.slim.png');
    background-position: 0;
}
.fhn .ach .gft.gfu.ab {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4169.png.slim.png');
}
.fhn .ach .dl {
    color: #999;
    font-size: 24rpx;
    line-height: 1;
    padding: 8rpx 0 12rpx;
    text-align: right;
    white-space: nowrap;
}
.fhn .gfv {
    padding: 32rpx 24rpx 32rpx 78rpx;
}
.fhn .gfw .vz {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.fhn .gfw .vz:not(:first-child) {
    margin-top: 16rpx;
}
.fhn .gfw .vz text {
    color: #58595b;
    font-size: 28rpx;
    font-weight: 400;
    height: 28rpx;
    line-height: 28rpx;
}
.fhn .gfw .vz.an2 text {
    color: #ff6722;
}
.fhn .ej5 {
    align-items: center;
    display: flex;
    margin-top: 16rpx;
}
.fhn .ej5 .alo {
    color: #9c9c9c;
    flex: 1;
    font-size: 24rpx;
    line-height: 1;
}
.fhn .ej5 .vz {
    color: #58595b;
    font-size: 28rpx;
    margin-right: 10rpx;
}
.fhn .gfx {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-top: 12rpx;
    text-align: right;
    width: 100%;
}
.fhn .vz {
    color: #58595b;
    font-size: 32rpx;
    font-weight: 400;
    height: 32rpx;
    line-height: 32rpx;
}
.fhn ._w {
    color: #151516;
    font-size: 28rpx;
    font-weight: 400;
    height: 28rpx;
    line-height: 28rpx;
}
.fhn .a5d {
    font-weight: 700;
}
.fhn .gfy {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin: 0 24rpx;
    padding: 18rpx 24rpx 20rpx;
}
.fhn .btl {
    padding: 24rpx;
}
.fhn .gfz {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.fhn .gf0 {
    padding: 24rpx 32rpx;
}
.fhn .gf0,
.fhn .gf0 .gf1 {
    align-items: center;
    display: flex;
}
.fhn .gf0 .gf1 .ami,
.fhn .gf0 .gf1 .gf2 {
    height: 48rpx;
    width: 48rpx;
}
.fhn .gf0 .gf1 .ami:not(:first-child),
.fhn .gf0 .gf1 .gf2:not(:first-child) {
    margin-left: -24rpx;
}
.fhn .gf0 .gf1 .gf2 {
    border: 1px solid #fff;
    border-radius: 8rpx;
    overflow: hidden;
}
.fhn .gf0 .gf1 .ami {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/1fde.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
}
.fhn .gf0 .gf3 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
    margin-left: 8rpx;
}
.gf4 {
    align-items: center;
    display: flex;
    position: relative;
}
.gf5 {
    margin-right: 12rpx;
    min-width: 30rpx;
}
</style>
