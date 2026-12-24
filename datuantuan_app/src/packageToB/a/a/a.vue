<template>
    <view>
        <v class="ads item-wrap-class">
            <gk @onTapWrap="en" :ignoreEmoji="ignoreEmoji" :item="item"></gk>
            <gl @onTapWrap="en" :ignoreEmoji="ignoreEmoji" :item="item" :tracking="trackingData"></gl>
            <tn :groupData="item.gameplayOrderGroupInfo" :item="item" v-if="item.gameplayOrderGroupInfo"></tn>
            <v class="btk" v-if="item.applicationInfoList && item.applicationInfoList.length > 0">
                <gt :applicationInfoList="item.applicationInfoList"></gt>
            </v>
            <v class="btj" v-if="item.displayType !== DISPLAY_TYPE.localLifeServer">
                <gm
                    showSecretRemark
                    showPurchaseCancelRemark
                    showMentionDetail
                    showLogisticInfo
                    canCopyRemark
                    canCopyAddress
                    canCallMentionPhone
                    @onModifySite="oh"
                    @onToggleEditAddressDialog="em"
                    @showApplyVirtualMobileDialog="showApplyVirtualMobileDialog"
                    @showModifyAddressPanel="changeModifyOrderAddressPanel"
                    @showProductCodeInputDialog="showProductCodeInputDialog"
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
                    :trackingData="trackingData"
                ></gm>
            </v>
            <v class="btl" v-if="item && item.parentOrderSn">
                <gr
                    @cancel="Uf"
                    @confirmAcgPaid="eG"
                    @processRefund="eD"
                    @refund="Ug"
                    @showAfterSalesDetail="showAfterSalesDetail"
                    @toDetail="en"
                    :item="item"
                    :operationControl="operationControl"
                    :trackingData="trackingData"
                ></gr>
            </v>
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
        <gq :activityNo="activityNo" @close="em" @editSuccess="editSuccess" :item="item" :show="showEditAddressDialog" v-if="showEditAddressDialog"></gq>
        <gp
            :activityNo="activityNo"
            @close="ej"
            @submit="ei"
            :isHelpSellOrder="item.isHelpSellOrder"
            :itemActivityNo="item.activityNo"
            :orderSn="item.parentOrderSn"
            :selfPickSiteNo="item.selfPickSiteNo"
            v-if="mentionAddressDialogVisible"
        ></gp>
        <gn @close="eH" @update="updateListItem" :parentOrderSn="item.parentOrderSn" :virtualMobileStatus="item.virtualMobileStatus" v-if="applyVirtualMobileDialogVisible"></gn>
        <c9 :afterFullRefund="cancelOrderDialogIsAfterFullRefund" @cancel="closeCancelOrderDialog" @confirm="handleCancelOrder" v-if="cancelOrderDialogVisible"></c9>
        <go @cancel="eE" @confirm="ey" v-if="confirmRefundDialogVisible"></go>
        <gs @hide="eq" @refund="er" @refundAndCancel="es" v-if="chooseRefundDialogVisible"></gs>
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
        <gv @close="eI" @success="eJ" :parentOrderSn="item.parentOrderSn" :subDroneOrderList="subDroneOrderList" v-if="productCodeInputDialogVisible"></gv>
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
import gk from '../../../e/x/a/f/c/a';
import gl from '../../../e/x/a/f/b/a';
import gm from '../../../e/x/a/f/d/a';
import ct from '../../../mainAsy/a/b8';
import gn from '../../../mainAsy/a/b/a';
import c9 from '../../../e/x/a/b/a';
import go from '../../../e/x/a/e/a';
import gp from '../../../mainAsy/a/b6';
import gr from '../../../e/x/a/g/b';
import gq from '../../../mainAsy/a/b5';
import c7 from '../../../e/x/a/c/a';
import gs from '../../../e/x/a/d/a';
import c8 from '../../../mainAsy/a/ca';
import gt from '../../../e/cy/a';
import i from '../../../e/cl/b';
import an from '../../../e/ep/b';
import gu from '../../../e/cm/a';
import tn from '../h/c/e/a';
import gv from '../../../e/x/a/i/a';
import a from '../../../e/bv/e';
var t = require('../../../c');
(0, t.p)({
    b: [t.d1],
    externalClasses: ['item-wrap-class'],
    p: {
        item: [
            3,
            {},
            function () {
                this.eo();
            }
        ],
        index: Number,
        activityNo: String,
        isSiteCommission: [
            2,
            false,
            function () {
                this.eo();
            }
        ],
        trackingData: [3, {}],
        ignoreEmoji: [2, false]
    },
    d: {
        DISPLAY_TYPE: t.bG
    },
    m: {
        oh() {
            var { trackingData: t } = this;
            if (t.modifySiteBtn) {
                this.$click({
                    page_el_sn: t.modifySiteBtn
                });
            }
            this.eh();
        },
        handleModifyAddress() {
            var { trackingData: t } = this;
            if (t.modifyAddressBtn) {
                this.$click({
                    page_el_sn: t.modifyAddressBtn
                });
            }
            this.em();
        },
        Uf() {
            var { trackingData: t } = this;
            if (t.cancelOrderBtn) {
                this.$click({
                    page_el_sn: t.cancelOrderBtn
                });
            }
            this.a_();
        },
        Ug() {
            var { trackingData: t } = this;
            if (t.refundBtn) {
                this.$click({
                    page_el_sn: t.refundBtn
                });
            }
            this.ep();
        },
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
.ads .btl {
    padding-bottom: 8rpx;
    padding-top: 32rpx;
}
@import '@/c/b2/b.css';
</style>
