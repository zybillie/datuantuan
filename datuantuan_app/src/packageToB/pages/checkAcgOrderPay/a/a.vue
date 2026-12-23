<template>
    <view>
        <v class="ads item-wrap-class">
            <gk :item="item"></gk>
            <v class="hd8">
                <vm isB :frontBillStatus="item.frontBillStatus" :list="item.acgPaymentDetailList"></vm>
            </v>
            <v class="btl">
                <v class="g5">¥{{ item.orderAmount }}</v>
                <gr
                    showAfterSalesDetailBtn
                    showCancelFirstLevel
                    showDetailFirstLevel
                    @cancel="a_"
                    @confirmAcgPaid="eG"
                    @processRefund="eD"
                    @refund="ep"
                    @showAfterSalesDetail="showAfterSalesDetail"
                    @toDetail="en"
                    enableMoreBtnCount="3"
                    :item="item"
                    :operationControl="operationControl"
                    :trackingData="trackingData"
                ></gr>
            </v>
        </v>
        <ct
            @close="hideRemarkDialog"
            @submit="submitRemark"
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
import gk from './b/a';
import vm from '../../../$/nk';
import ct from '../../../../mainAsy/a/b8';
import c9 from '../../../../e/x/a/b/a';
import go from '../../../../e/x/a/e/a';
import gp from '../../../../mainAsy/a/b6';
import gq from '../../../../mainAsy/a/b5';
import gr from '../../../../e/x/a/g/b';
import c7 from '../../../../e/x/a/c/a';
import gs from '../../../../e/x/a/d/a';
import c8 from '../../../../mainAsy/a/ca';
import gu from '../../../../e/cm/a';
import __wtu_imp_e from '../../../../e/b1/b';
import i from '../../../../e/cl/b';
import an from '../../../../e/ep/b';
import a from '../../../../e/bv/e';
var t = require('../../../../c');
var e = {
    hideAcgNoticePayment: true,
    showCopy: false,
    showOperationLog: false
};
(0, t.p)({
    b: [t.d1],
    externalClasses: ['item-wrap-class'],
    p: {
        item: [
            3,
            {},
            function () {
                if (this.hasAttached) {
                    this.eo(e);
                }
            }
        ],
        index: Number,
        trackingInfo: [
            3,
            {},
            function (e) {
                if (e && e.orderCard) {
                    if (
                        (0, t.d2)(
                            {
                                trackingData: e.orderCard
                            },
                            this
                        )
                    ) {
                        return;
                    }
                    this.s({
                        trackingData: e.orderCard
                    });
                }
            }
        ],
        ignoreEmoji: [2, false]
    },
    d: {
        DISPLAY_TYPE: t.bG,
        trackingData: {}
    },
    isRefunded: false,
    isCanceled: false,
    hasAttached: false,
    pageLifetimes: {},
    lifetimes: {
        attached() {
            this.hasAttached = true;
            this.eo(e);
        }
    },
    m: {
        emptyFunction() {}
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
.ads .btl {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 26rpx;
    justify-content: space-between;
    padding-top: 24rpx;
}
.ads .btl .g5 {
    font-weight: 700;
}
.ads .hd8 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    margin: 0-24rpx;
}
@import '@/c/b2/b.css';
</style>
