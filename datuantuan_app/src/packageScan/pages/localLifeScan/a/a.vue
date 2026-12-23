<template>
    <view>
        <v class="ads item-wrap-class">
            <e @onImpr="nR"></e>
            <block v-if="!lazyRender || impred">
                <gk showActivity @onTapWrap="en" :helpSellName="item.helpSellNickname" :ignoreEmoji="ignoreEmoji" :item="item"></gk>
                <gl @onTapWrap="en" :ignoreEmoji="ignoreEmoji" :item="item" :tracking="trackingData"></gl>
                <v class="btk" v-if="item.applicationInfoList && item.applicationInfoList.length > 0">
                    <gt :applicationInfoList="item.applicationInfoList"></gt>
                </v>
                <v class="btj" v-if="item.displayType !== DISPLAY_TYPE.localLifeServer">
                    <gm
                        canCopyRemark
                        showSecretRemark
                        showPurchaseCancelRemark
                        showMentionDetail
                        showLogisticInfo
                        canCopyAddress
                        canCallMentionPhone
                        :appointmentType="LOCAL_LIFE_COUPON_APPOINTMENT_TYPE.LOCAL_SCAN"
                        @onModifySite="eh"
                        @onToggleEditAddressDialog="em"
                        @showModifyAddressPanel="changeModifyOrderAddressPanel"
                        @showRemarkDialog="showRemarkDialog"
                        @toggleRealReceiveInfo="toggleRealReceiveInfo"
                        @updateLogistics="ek"
                        @viewExpress="el"
                        :canCallPhone="operationControl.canCallPhone"
                        :canEditAddressInfo="operationControl.canEditAddressInfo"
                        :canEditMentionAddress="operationControl.canEditMentionAddress"
                        :canEditRemark="operationControl.canEditRemark"
                        :item="item"
                        :showPrivateBtn="operationControl.showPrivateBtn"
                        :showReceiveAddress="operationControl.showReceiveAddress"
                    ></gm>
                </v>
                <c6
                    :appointmentTime="item.appointmentTime"
                    :appointmentType="LOCAL_LIFE_COUPON_APPOINTMENT_TYPE.LOCAL_SCAN"
                    @update="refreshPage"
                    :parentOrderSn="item.parentOrderSn"
                    v-if="item.appointmentTime.applyStatus === APPOINTMENT_APPLY_STATUS.UNHANDLE"
                ></c6>
            </block>
        </v>
        <ct
            @close="hideRemarkDialog"
            @submit="submitRemark"
            :businessRemarkMediaList="item.businessRemarkMediaList"
            :canEditPrivateRemark="operationControl.canEditPrivateRemark"
            :isModify="!!item.businessNote"
            :isSelectPrivateRemark="isSelectPrivateRemark"
            :privateRemark="item.secretRemark"
            :remark="item.businessNote"
            v-if="remarkDialogVisible"
        ></ct>
        <c9 :afterFullRefund="cancelOrderDialogIsAfterFullRefund" @cancel="closeCancelOrderDialog" @confirm="handleCancelOrder" v-if="cancelOrderDialogVisible"></c9>
        <go @cancel="eE" @confirm="ey" v-if="confirmRefundDialogVisible"></go>
        <gs @hide="eq" @refund="er" @refundAndCancel="es" v-if="chooseRefundDialogVisible"></gs>
        <gp :activityNo="item.activityNo" @close="ej" @submit="ei" :orderSn="item.parentOrderSn" :selfPickSiteNo="item.selfPickSiteNo" v-if="mentionAddressDialogVisible"></gp>
        <gq @close="em" @editSuccess="editSuccess" :item="item" :show="showEditAddressDialog" v-if="showEditAddressDialog"></gq>
        <c7 @cancelAll="bg" @cancelSingle="bf" @hide="ba" v-if="chooseCancelDialogVisible"></c7>
        <c8 @close="be" @confirm="bb" :item="item" v-if="singleCancelDialogVisible"></c8>
        <gu
            isB
            @close="changeModifyOrderAddressPanel"
            @reviewModifyAddress="eF"
            :customModifyAddress="item.customModifyAddress"
            :orderInfo="item"
            v-if="showModifyOrderAddressPanel"
        ></gu>
        <!-- parse <template is="orderBehavior" :data="{item:item,FrontBillStatus:FrontBillStatus}"></template> -->
        <block name="orderBehavior" v-if="false">
            <an id="_wxModal"></an>
            <i customWXContentSlot overHeader wxModal id="changeOrderStatusModal" :show="false">
                <v class="lu" v-if="item.frontBillStatus !== FrontBillStatus.match">
                    该订单
                    <text class="ll">
                        <block v-if="item.frontBillStatus === FrontBillStatus.needBill">未上传账单对账</block>
                        <block v-else-if="item.frontBillStatus === FrontBillStatus.priceNotMatch">凭证总金额与订单金额不符</block>
                        <block v-else-if="item.frontBillStatus === FrontBillStatus.notMatch">账单流水未匹配</block>
                        <block v-else>凭证异常</block>
                    </text>
                    ，请谨慎操作
                </v>
            </i>
        </block>
    </view>
</template>

<script>
import gk from '../../../../e/x/a/f/c/a';
import gl from '../../../../e/x/a/f/b/a';
import gm from '../../../../e/x/a/f/d/a';
import ct from '../../../../mainAsy/a/b8';
import c9 from '../../../../e/x/a/b/a';
import go from '../../../../e/x/a/e/a';
import gp from '../../../../mainAsy/a/b6';
import gq from '../../../../mainAsy/a/b5';
import gr from '../../../../e/x/a/g/b';
import c7 from '../../../../e/x/a/c/a';
import gs from '../../../../e/x/a/d/a';
import c8 from '../../../../mainAsy/a/ca';
import gt from '../../../../e/cy/a';
import gu from '../../../../e/cm/a';
import __wtu_imp_e from '../../../../e/b1/b';
import c6 from '../../../../e/ch/b/b';
import i from '../../../../e/cl/b';
import an from '../../../../e/ep/b';
import a from '../../../../e/bv/e';
var e = require('../../../../c');
require('../../../../n/bh/a');
(0, e.p)({
    b: [e.d1],
    externalClasses: ['item-wrap-class'],
    p: {
        item: [
            3,
            {},
            function () {
                if (this.hasAttached) {
                    this.eo();
                }
            }
        ],
        index: Number,
        trackingInfo: [
            3,
            {},
            function (a) {
                if (a && a.orderCard) {
                    if (
                        (0, e.d2)(
                            {
                                trackingData: a.orderCard
                            },
                            this
                        )
                    ) {
                        return;
                    }
                    this.s({
                        trackingData: a.orderCard
                    });
                }
            }
        ],
        ignoreEmoji: [2, false],
        lazyRender: [2, false]
    },
    d: {
        DISPLAY_TYPE: e.bG,
        trackingData: {},
        impred: false,
        LOCAL_LIFE_COUPON_APPOINTMENT_TYPE: e.df,
        APPOINTMENT_APPLY_STATUS: e.e4
    },
    isRefunded: false,
    isCanceled: false,
    hasAttached: false,
    pageLifetimes: {},
    lifetimes: {
        attached() {
            this.hasAttached = true;
            this.eo();
        }
    },
    m: {
        emptyFunction() {},
        nR() {
            var { trackingInfo: a, index: r } = this;
            var t = (0, e.k)(a, 'orderCard.orderCardEle');
            if (t) {
                this.$impr({
                    page_el_sn: t,
                    extParams: {
                        index: r
                    }
                });
            }
            this.s({
                impred: true
            });
        },
        refreshPage() {
            this.t('refreshPage');
        }
    }
});
</script>
<style>
.lu .ll {
    color: #fa5151;
}
.ads {
    background: #fff;
    color: #58595b;
    font-size: 28rpx;
    padding: 24rpx;
    width: 100%;
}
.ads .btj {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    margin-top: 26rpx;
    padding: 18rpx 24rpx 20rpx;
}
.ads .btk {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    margin-top: 26rpx;
    padding-top: 28rpx;
}
@import '@/c/b2/b.css';
</style>
