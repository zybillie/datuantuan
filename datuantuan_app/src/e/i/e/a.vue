<template>
    <view>
        <v class="ads item-wrap-class" :style="'min-height: ' + (item.displayType === DISPLAY_TYPE.localLifeServer ? 400 : 800) + 'rpx'">
            <e @onImpr="nR"></e>
            <block v-if="!lazyRender || impred">
                <gk showActivity @onTapWrap="en" :helpSellName="item.helpSellNickname" :ignoreEmoji="ignoreEmoji" :item="item"></gk>
                <gl @onTapWrap="en" :ignoreEmoji="ignoreEmoji" :item="item" :tracking="trackingData"></gl>
                <v class="btk" v-if="item.applicationInfoList && item.applicationInfoList.length > 0">
                    <gt :applicationInfoList="item.applicationInfoList"></gt>
                </v>
                <v class="btj" v-if="item.displayType !== DISPLAY_TYPE.localLifeServer">
                    <gm
                        canCopyAddress
                        showSecretRemark
                        showPurchaseCancelRemark
                        showMentionDetail
                        showLogisticInfo
                        canCopyRemark
                        canCallMentionPhone
                        @onModifySite="eh"
                        @onToggleEditAddressDialog="em"
                        @showApplyVirtualMobileDialog="showApplyVirtualMobileDialog"
                        @showModifyAddressPanel="changeModifyOrderAddressPanel"
                        @showProductCodeInputDialog="showProductCodeInputDialog"
                        @showRemarkDialog="showRemarkDialog"
                        @toggleRealReceiveInfo="toggleRealReceiveInfo"
                        @updateItem="updateListItem"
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
                <v class="btl">
                    <gr
                        @cancel="a_"
                        @confirmAcgPaid="eG"
                        @processRefund="eD"
                        @refund="ep"
                        @showAfterSalesDetail="showAfterSalesDetail"
                        @toDetail="en"
                        :item="item"
                        :operationControl="operationControl"
                        :trackingData="trackingData"
                    ></gr>
                </v>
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
        <gn @close="eH" @update="updateListItem" :parentOrderSn="item.parentOrderSn" :virtualMobileStatus="item.virtualMobileStatus" v-if="applyVirtualMobileDialogVisible"></gn>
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
        <gv @close="eI" @success="eJ" :parentOrderSn="item.parentOrderSn" :subDroneOrderList="subDroneOrderList" v-if="productCodeInputDialogVisible"></gv>
        <!-- parse <template is="orderBehavior" :data="{item:item,FrontBillStatus:FrontBillStatus}"></template> -->
        <block name="orderBehavior">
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
import gk from '../../x/a/f/c/a';
import gl from '../../x/a/f/b/a';
import gm from '../../x/a/f/d/a';
import ct from '../../../mainAsy/a/b8';
import gn from '../../../mainAsy/a/b/a';
import c9 from '../../x/a/b/a';
import go from '../../x/a/e/a';
import gp from '../../../mainAsy/a/b6';
import gq from '../../../mainAsy/a/b5';
import gr from '../../x/a/g/b';
import c7 from '../../x/a/c/a';
import gs from '../../x/a/d/a';
import c8 from '../../../mainAsy/a/ca';
import gt from '../../cy/a';
import gu from '../../cm/a';
import __wtu_imp_e from '../../b1/b';
import __wtu_imp_i from '../../cl/b';
import an from '../../ep/b';
import gv from '../../x/a/i/a';
import a from '../../bv/e';
var e = require('../../../c');
require('../../../n/bh/a');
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
        impred: false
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
            var { trackingInfo: a, index: t } = this;
            var i = (0, e.k)(a, 'orderCard.orderCardEle');
            if (i) {
                this.$impr({
                    page_el_sn: i,
                    extParams: {
                        index: t
                    }
                });
            }
            this.s({
                impred: true
            });
        }
    }
});
</script>
<style>
@import '@/c/b2/b.css';
</style>
