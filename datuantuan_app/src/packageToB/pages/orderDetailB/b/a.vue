<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="vipTag" v-if="false">
            <v class="ado" :style="'background-image: url(' + imgUtil.getCDNImgURL(item.vipTagImg) + ');'" v-if="item.vipTagImg"></v>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="chatBtn" v-if="false">
            <g @tap.native="n7" externalClass="e5" :src="imgUtil.getCDNImgURL('wx/130b')" v-if="showChatBtn"></g>
        </block>

        <el usePlace :hiddenBorder="promiseDeadLine">
            <vk
                isInHeader
                @onSwitch="setDataBooleanChange($event, { path: 'showChangeOrderStatusPanel' })"
                :canSwitch="item.subActivityType === SUB_ACTIVITY_TYPE.ACG_GOODS && item.aggregateStatus !== ORDER_STATUS.SHIP"
                data-path="showChangeOrderStatusPanel"
                :orderStatus="item.aggregateStatus"
                :supplyAndPurchaseStatus="item.supplyAndPurchaseStatus"
            ></vk>
        </el>
        <v class="gm">
            <block v-if="promiseDeadLine">
                <v class="g6i" :style="'top: ' + kttHeader.navbarHeight + 'px'">
                    <vk :statusTips="promiseDeadLine"></vk>
                    <v class="g6r"></v>
                </v>
                <v class="g6j">
                    <vk :statusTips="promiseDeadLine"></vk>
                </v>
            </block>
            <v @tap.native="Wk" class="h3y" v-if="starGroupBar.visible">
                <v class="cnl">发货超时，已赔付你的团员 {{ starGroupBar.cost }} 元无门槛券</v>
                <v class="h1q"></v>
                <v class="ev"></v>
            </v>
            <v class="h3z" v-if="freezeTipBarInfo.showFreezeTipBar && item.subActivityType !== 9">
                <v class="h30"></v>
                <v class="c39">{{ freezeTipBarInfo.freezeTipLabel }}</v>
                <v @tap.native="Wj" class="h31"></v>
            </v>
            <v class="g6u" v-if="item && item.subActivityType === 9">
                <v class="g6w">
                    <v class="left">
                        <text class="g6x">付款凭证</text>
                        <g @tap.native="clickPaymentTipsBtn" src="https://promotion.pddpic.com/promo/ktt/wx/a475.png.slim.png"></g>
                    </v>
                    <v
                        @tap.native="setDataBooleanChange($event, { path: 'showCertificatePanel' })"
                        class="right"
                        data-path="showCertificatePanel"
                        v-if="
                            item.acgPaymentDetailList &&
                            item.acgPaymentDetailList.length &&
                            item.aggregateStatus === ORDER_STATUS.TO_PAY &&
                            acgPaymentImageList &&
                            acgPaymentImageList.length &&
                            item.acgPaymentDetailList &&
                            item.acgPaymentDetailList.length
                        "
                    >
                        <v class="g6y g6z" v-if="item.frontBillStatus === FrontBillStatus.needCertificate">凭证异常</v>
                        <v class="g6y" v-else-if="item.frontBillStatus === FrontBillStatus.needBill">凭证已识别</v>
                        <v class="g6y" v-else-if="item.frontBillStatus === FrontBillStatus.match">对账成功</v>
                        <v class="g6y g6z" v-else>对账异常</v>
                        <v class="d"></v>
                    </v>
                </v>
                <v class="amw">
                    <v class="left" v-if="acgPaymentImageList && acgPaymentImageList.length < MAX_IMG_NUM">
                        <cr noPreview showAddBtn @addImage="addThumbnail" closeClass="idb" imgClass="doe" :itemHeight="116" :itemWidth="116" :useDefaultUpload="false"></cr>
                    </v>
                    <scroll-view scrollX class="g6v">
                        <v class="list-container">
                            <v class="boa" v-for="(item, index) in acgPaymentImageList || []" :key="index">
                                <cr
                                    noPreview
                                    @deleteGallery="deleteThumbnail($event, { index })"
                                    @onImgClick="previewGalleries($event, { index })"
                                    closeClass="idb"
                                    :data="item"
                                    :data-index="index"
                                    imgClass="doe"
                                    :itemHeight="116"
                                    :itemWidth="116"
                                    :useDefaultUpload="false"
                                ></cr>
                            </v>
                        </v>
                    </scroll-view>
                </v>
            </v>
            <v class="fl" v-if="item && item.subActivityType === 9"></v>
            <v class="btj aiy">
                <v class="h33" slot="header">
                    <v class="amm">{{ item.expressName }}订单</v>
                    <v @tap.native="el" class="amn" v-if="item.orderLogistics && item.orderLogistics.length">
                        查看物流
                        <v class="ev"></v>
                    </v>
                </v>
                <v class="h32"></v>
                <gm
                    showSecretRemark
                    showPurchaseCancelRemark
                    showMentionDetail
                    showLogisticInfo
                    customHeader
                    canCopyRemark
                    canCopyAddress
                    canCallMentionPhone
                    :appointmentType="LOCAL_LIFE_COUPON_APPOINTMENT_TYPE.ORDER_B_DETAIL"
                    @onModifySite="oh"
                    @onToggleEditAddressDialog="em"
                    @showModifyAddressPanel="changeModifyOrderAddressPanel"
                    @showProductCodeInputDialog="showProductCodeInputDialog"
                    @showRemarkDialog="showRemarkDialog"
                    @toggleRealReceiveInfo="toggleRealReceiveInfo"
                    @updateItem="updateListItem"
                    @updateLogistics="ek"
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
            <v class="fl"></v>
            <v class="h34 aiy" v-if="item.parentOrderSn">
                <v class="h1s" v-if="item.displayType === DISPLAY_TYPE.localLifeServer">
                    <v class="left">
                        <j externalClass="h" :src="item.avatar"></j>
                        <v class="ahj">
                            <v class="g4">{{ item.nickName }}</v>
                            <v class="e7_" v-if="helpSellName">({{ helpSellName }}帮卖订单)</v>
                        </v>
                    </v>
                    <v class="right">
                        <!-- parse <template is="vipTag" :data="{item:item}"></template> -->
                        <block name="vipTag">
                            <v class="ado" :style="'background-image: url(' + imgUtil.getCDNImgURL(item.vipTagImg) + ');'" v-if="item.vipTagImg"></v>
                        </block>
                        <!-- parse <template is="chatBtn" :data="{showChatBtn:showChatBtn}"></template> -->
                        <block name="chatBtn">
                            <g @tap.native="n7" externalClass="e5" :src="imgUtil.getCDNImgURL('wx/130b')" v-if="showChatBtn"></g>
                        </block>
                    </v>
                </v>
                <v class="bun" v-else-if="item.displayType !== DISPLAY_TYPE.wheel">
                    <v class="alq">
                        跟团号：
                        <v class="ajo">{{ item.participateNo }}</v>
                    </v>
                    <v class="e7_" v-if="helpSellName">({{ helpSellName }}帮卖订单)</v>
                </v>
                <v class="h35">
                    <v class="dy" v-if="item.displayType !== DISPLAY_TYPE.localLifeServer">
                        <j externalClass="h" :src="item.avatar"></j>
                        <v class="ahj">
                            <v class="g4">{{ item.nickName }}</v>
                            <v class="gcy" v-if="item.buyerRemark">({{ item.buyerRemark }})</v>
                        </v>
                        <!-- parse <template is="vipTag" :data="{item:item}"></template> -->
                        <block name="vipTag" v-if="false">
                            <v class="ado" :style="'background-image: url(' + imgUtil.getCDNImgURL(item.vipTagImg) + ');'" v-if="item.vipTagImg"></v>
                        </block>
                        <!-- parse <template is="chatBtn" :data="{showChatBtn:showChatBtn}"></template> -->
                        <block name="chatBtn" v-if="false">
                            <g @tap.native="n7" externalClass="e5" :src="imgUtil.getCDNImgURL('wx/130b')" v-if="showChatBtn"></g>
                        </block>
                    </v>
                    <v class="h36">
                        <w0 :item="item"></w0>
                    </v>
                    <wz :item="item"></wz>
                </v>
                <v @tap.native="n4" class="vz">
                    <v class="dkl">
                        <v class="left">{{ item.payTimeStr }}</v>
                        <v :class="'right ' + (item.aggregateStatus === ORDER_STATUS.CANCEL ? 'ant' : '')">
                            <v class="abh">共{{ item.subActivityType !== 9 ? item.totalGoodsQuantity : item.validGoodsQuantity }}件，</v>
                            <v class="h2l">
                                {{ item.subActivityType === 9 ? '应收' : '实收' }}
                                <v class="ajo">￥{{ item.orderAmount }}</v>
                            </v>
                        </v>
                    </v>
                    <v class="h37" v-if="item.platformDiscountYuan > 0">含平台补贴{{ item.platformDiscountYuan }}元</v>
                </v>
            </v>
            <block v-if="item.applicationInfoList && item.applicationInfoList.length > 0">
                <v class="fl"></v>
                <v class="h38">
                    <gt :applicationInfoList="item.applicationInfoList"></gt>
                </v>
            </block>
            <block v-if="item.displayType !== DISPLAY_TYPE.wheel && item.displayType !== DISPLAY_TYPE.localLifeServer">
                <v class="fl"></v>
                <v @tap.native="We" class="ei0 aiy">
                    <v class="xz">
                        <text v-if="item.displayType === DISPLAY_TYPE.mall">(店铺)</text>
                        {{ item.activityTitle }}
                    </v>
                    <v class="btn">
                        查看
                        <v class="d"></v>
                    </v>
                </v>
            </block>
            <vp :localServiceInfo="item.localServiceInfo" v-if="item.displayType === DISPLAY_TYPE.localLifeServer && item.localServiceInfo"></vp>
            <v class="fl"></v>
            <v class="fhn aiy">
                <v class="t">订单信息</v>
                <v class="ah-">
                    <v class="beq" v-if="item.displayType !== DISPLAY_TYPE.wheel && item.displayType !== DISPLAY_TYPE.localLifeServer">
                        <v class="left">跟团号：</v>
                        <v class="right">{{ item.participateNo }}</v>
                    </v>
                    <v class="beq">
                        <v class="left">下单人：</v>
                        <v class="right">
                            <g externalClass="f3x" :src="item.avatar"></g>
                            <v class="f3y">{{ item.nickName }}</v>
                            <g externalClass="ado" :src="vipTagUrl" v-if="vipTagUrl"></g>
                        </v>
                    </v>
                    <v class="beq">
                        <v class="left">订单编号：</v>
                        <v class="right">
                            {{ item.parentOrderSn }}
                            <v @tap.native="copyOrderSn" class="f3z" v-if="item.parentOrderSn">复制</v>
                        </v>
                    </v>
                    <v class="beq">
                        <v class="left">{{ item.subActivityType === 9 ? '下单时间：' : '支付时间：' }}</v>
                        <v class="right">{{ payTime }}</v>
                    </v>
                    <v class="beq" v-if="receiptTime">
                        <v class="left">确认收货：</v>
                        <v class="right">{{ receiptTime }}</v>
                    </v>
                    <v class="beq" v-if="fmtAcgMergedNoListStr">
                        <v class="left">合并订单：</v>
                        <v class="right">原跟团号{{ fmtAcgMergedNoListStr }}</v>
                    </v>
                </v>
            </v>
            <block v-if="isPurchaseOrder">
                <v class="fl"></v>
                <v class="aiy fhn f2t">
                    <v class="t h4b">
                        <v class="d4">采购单信息</v>
                        <v @tap.native="Wf" class="right gcs" v-if="purchaseOrder">
                            查看
                            <v class="ev"></v>
                        </v>
                        <v class="right" v-else>
                            <text class="h4c">待采购</text>
                        </v>
                    </v>
                    <v class="ah-" v-if="purchaseOrder">
                        <v class="beq" style="height: auto">
                            <v class="left">订单编号：</v>
                            <v class="right">
                                {{ purchaseOrder.parentOrderSn }}
                                <v
                                    @tap.native="copyOrderSn($event, { orderSn: purchaseOrder.parentOrderSn })"
                                    class="f3z"
                                    :data-order-sn="purchaseOrder.parentOrderSn"
                                    v-if="purchaseOrder.parentOrderSn"
                                >
                                    复制
                                </v>
                            </v>
                        </v>
                        <v class="beq">
                            <v class="left">推单时间：</v>
                            <v class="right">{{ purchaseOrder.pushTime }}</v>
                        </v>
                        <v class="beq">
                            <v class="left">支付时间：</v>
                            <v class="right">{{ purchaseOrder.purchasePayTime || '暂无' }}</v>
                        </v>
                        <v class="beq" style="height: auto" v-if="displayLatest">
                            <v class="left h39">采购记录：</v>
                            <v class="right h39 h3_">
                                {{ latestRecord.roleName }}[
                                <text class="h4a">{{ latestRecord.nickname }}</text>
                                ]于{{ latestRecord.operateAt }}{{ latestRecord.operateDesc }}
                                <text @tap="Wh" class="h3-" v-if="showViewMoreBtn">点击查看更多</text>
                            </v>
                        </v>
                        <v class="beq" v-if="purchaseOrder.afterSalesText">
                            <v class="left">售后状态：</v>
                            <v class="right">{{ purchaseOrder.afterSalesText }}</v>
                        </v>
                    </v>
                </v>
            </block>
            <block v-if="orderSn && operationControl.showOperationLog">
                <v class="fl"></v>
                <v class="aiy fhn f2t">
                    <v @tap.native="oy" class="t h4b">
                        <v class="d4">订单操作记录</v>
                        <v class="right gcs">
                            查看
                            <v class="ev"></v>
                        </v>
                    </v>
                </v>
            </block>
            <v class="fl"></v>
        </v>
        <t></t>
        <v class="bis"></v>
        <v class="ha">
            <gr
                showAfterSalesDetailBtn
                showCancelFirstLevel
                @cancel="Uf"
                @confirmAcgPaid="eG"
                @processRefund="eD"
                @refund="Ug"
                @showAfterSalesDetail="showAfterSalesDetail"
                :item="item"
                :operationControl="operationControl"
                :showDetail="false"
                :trackingData="trackingData"
            ></gr>
            <t></t>
        </v>
        <gq :activityNo="item.activityNo" @close="em" @editSuccess="editSuccess" :item="item" :show="showEditAddressDialog" v-if="showEditAddressDialog"></gq>
        <gp :activityNo="item.activityNo" @close="ej" @submit="ei" :orderSn="item.parentOrderSn" :selfPickSiteNo="item.selfPickSiteNo" v-if="mentionAddressDialogVisible"></gp>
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
        <gs @hide="eq" @refund="er" @refundAndCancel="es" v-if="chooseRefundDialogVisible"></gs>
        <c8 @close="be" @confirm="bb" :item="item" v-if="singleCancelDialogVisible"></c8>
        <go @cancel="eE" @confirm="ey" v-if="confirmRefundDialogVisible"></go>
        <c9 :afterFullRefund="cancelOrderDialogIsAfterFullRefund" @cancel="closeCancelOrderDialog" @confirm="handleCancelOrder" v-if="cancelOrderDialogVisible"></c9>
        <c7 @cancelAll="bg" @cancelSingle="bf" @hide="ba" v-if="chooseCancelDialogVisible"></c7>
        <w1 @close="Wi" :recordList="recordList" :show="showRecordsPanel"></w1>
        <w2 @close="Wj" :freezeReason="freezeTipBarInfo.freezeReason" v-if="showFreezeExplainDialog"></w2>
        <ot show @close="Wk" v-if="showStarPromisePanel"></ot>
        <gu
            isB
            @close="changeModifyOrderAddressPanel"
            @reviewModifyAddress="eF"
            :customModifyAddress="item.customModifyAddress"
            :orderInfo="item"
            v-if="showModifyOrderAddressPanel"
        ></gu>
        <gv @close="eI" @success="eJ" :parentOrderSn="item.parentOrderSn" :subDroneOrderList="subDroneOrderList" v-if="productCodeInputDialogVisible"></gv>
        <p @close="setDataBooleanChange($event, { path: 'showCertificatePanel' })" data-path="showCertificatePanel" :show="showCertificatePanel" title="凭证详情">
            <v class="g60" slot="body">
                <scroll-view scrollY class="dd">
                    <vm canModify isB @onDelete="deleteThumbnailByUrl" :frontBillStatus="item.frontBillStatus" :list="item.acgPaymentDetailList"></vm>
                </scroll-view>
                <hw @confirm="Wm" okText="上传账单对账" v-if="item.frontBillStatus !== FrontBillStatus.needCertificate"></hw>
                <t v-else></t>
            </v>
        </p>
        <d2
            haveBefore
            show
            showSelectIcon
            @chooseChange="Wl($event, { path: 'showChangeOrderStatusPanel' })"
            @close="setDataBooleanChange($event, { path: 'showChangeOrderStatusPanel' })"
            data-path="showChangeOrderStatusPanel"
            fontSize="32"
            :haveBeforeBorder="false"
            :options="changeOrderStatusOptions"
            :selectCloseImmediately="false"
            title="修改订单状态"
            :value="'' + item.aggregateStatus"
            v-if="showChangeOrderStatusPanel"
        >
            <v class="h4d" slot="before">注意：【已发货】不可改为【未支付】和【已支付】</v>
        </d2>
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
import el from '../../../../e/b5/c';
import vk from '../../../$/dt';
import wz from '../../../../e/cw/a';
import gm from '../../../../e/x/a/f/d/a';
import gr from '../../../../e/x/a/g/b';
import gq from '../../../../mainAsy/a/b5';
import gp from '../../../../mainAsy/a/b6';
import ct from '../../../../mainAsy/a/b8';
import d2 from '../../../../e/cs/a';
import __wtu_imp_i from '../../../../e/cl/b';
import p from '../../../../e/b7/c';
import vm from '../../../$/nk';
import hw from '../../../$/c0';
import gs from '../../../../e/x/a/d/a';
import go from '../../../../e/x/a/e/a';
import c8 from '../../../../mainAsy/a/ca';
import c9 from '../../../../e/x/a/b/a';
import c7 from '../../../../e/x/a/c/a';
import w0 from '../d/a';
import gt from '../../../../e/cy/a';
import cr from '../../../../e/by/a';
import __wtu_imp_t from '../../../../e/b4/a/a';
import j from '../../../../e/b6/b';
import w1 from '../c/a';
import vp from '../../../$/do';
import w2 from '../a/a';
import gu from '../../../../e/cm/a';
import ot from '../../../$/el';
import ee from '../../../../e/bx/a';
import an from '../../../../e/ep/b';
import g from '../../../../e/bz/d';
import gv from '../../../../e/x/a/i/a';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/w');
var t = require('../../../../c');
var a = require('../../../c');
var i = require('../../../$/hl');
var r = {
    logo: 'https://promotion.pddpic.com/promo/ktt/wx/5cba.png.slim.png',
    logoStyle: 'width: 28rpx;height: 28rpx;',
    style: 'font-size: 20rpx;'
};
(0, t.p)({
    b: [t.d1, t.dc, t.Z, t.a],
    p: {
        orderSn: [
            0,
            '',
            (0, t._)(function (e) {
                var that = this;
                return (0, t.D)(function () {
                    if (e) {
                        return (0, t.a8)(that.initData().catch(t.e));
                    }
                });
            })
        ]
    },
    d: {
        DISPLAY_TYPE: t.bG,
        ORDER_STATUS: t.U,
        item: {},
        trackingData: {
            addExpressBtn: 4614253,
            updateExpressBtn: 4614252,
            viewExpressBtn: 4614254,
            forwardGroupBtn: 4614750,
            refundBtn: 4614751,
            cancelBtn: 4614752,
            copyOrderInfoBtn: 4614753,
            copyWholeOrderBtn: 4767329,
            copyOrderFilterCancelBtn: 4767330,
            afterSalesDetailBtn: 4614754,
            onlyRefundBtn: 4614755,
            refundAndCancelBtn: 4614756,
            cancelSingleBtn: 4614758,
            cancelAllBtn: 4614757,
            supplyPurchaseOrderBtn: 6165826
        },
        isSiteCommission: false,
        isShareHelpSell: false,
        operationControl: {},
        helpSellName: '',
        showChatBtn: false,
        showRecordsPanel: false,
        showViewMoreBtn: false,
        displayLatest: false,
        latestRecord: {},
        recordList: [],
        starGroupBar: {},
        showStarPromisePanel: false,
        freezeTipBarInfo: {
            showFreezeTipBar: false,
            freezeReason: 0,
            freezeTipLabel: ''
        },
        showFreezeExplainDialog: false,
        isOwner: false,
        isSupplyOwner: false,
        purchaseOrder: void 0,
        acgPaymentImageList: [],
        frontBillStatus: t.d6.notMatch,
        showCertificatePanel: false,
        SUB_ACTIVITY_TYPE: t.S,
        showChangeOrderStatusPanel: false,
        changeOrderStatusOptions: [
            {
                title: '未支付',
                key: '' + t.U.TO_PAY,
                justifyContent: 'space-between',
                paddingLeft: 32,
                color: '#151516',
                height: 112
            },
            {
                title: '已支付',
                key: '' + t.U.PAY,
                justifyContent: 'space-between',
                paddingLeft: 32,
                color: '#151516',
                height: 112
            },
            {
                title: '已发货',
                key: '' + t.U.SHIP,
                justifyContent: 'space-between',
                paddingLeft: 32,
                color: '#151516',
                height: 112
            }
        ],
        fmtAcgMergedNoListStr: '',
        MAX_IMG_NUM: 30,
        LOCAL_LIFE_COUPON_APPOINTMENT_TYPE: t.df
    },
    lifetimes: {},
    hasInit: false,
    m: {
        updateListItem() {
            try {
                this.initData();
            } catch (e) {
                console.log('CatchClause', e);
                console.log('CatchClause', e);
            }
        },
        updateListItemWithData(t) {
            if (void 0 === t) {
                t = {};
            }
            this.s({
                item: e(e({}, this.item), t)
            });
        },
        initData() {
            var that = this;
            this.$showLoading({
                mask: true
            });
            return Promise.all([this.Wb(), this.Wc()])
                .then(() => {
                    this.$hideLoading();
                    this.Wd();
                    this.checkPurchaseOrder();
                    this.n_();
                })
                .catch(
                    (0, t._)(function (a) {
                        that.$hideLoading();
                        return (0, t.f)(
                            (0, t.aj)({
                                title: a.errorMsg || '系统错误',
                                icon: 'none'
                            }),
                            function () {
                                that.$error({
                                    e: a,
                                    msg: 'initData fail'
                                });
                                if (getCurrentPages().length <= 1) {
                                    (0, t.bk)({
                                        url: t.L.index
                                    });
                                } else {
                                    (0, t.dy)();
                                }
                            }
                        );
                    })
                );
        },
        Wb() {
            var that = this;
            var { orderSn: n } = this;
            return (0, a.c6)({
                data: {
                    parent_order_sn: n
                },
                noErrorToast: true
            }).then(function (n) {
                if (void 0 === n) {
                    n = {};
                }
                var s = '';
                var o = '';
                var l = {};
                var {
                    vipLevel: d,
                    payTime: h,
                    receiptTime: c,
                    shippingStatus: u,
                    expressType: p,
                    servicePromise: { promiseTagList: m = [] } = {},
                    penaltyList: g,
                    freezeInfo: f,
                    acgOrderInfo: { acgMergedNoList: y = [] } = {}
                } = n;
                var v = (0, t.h4)(d);
                if (v) {
                    s = (0, t.u)(v);
                }
                if (!u && p === t.bE.express) {
                    var P = m.find((e) => e.key === t.di.DELIVERY_TIME);
                    if (P) {
                        o = '承诺在' + t.N.formatTime(P.deadLine, 'YYYY/MM/dd hh:mm') + '前发货';
                    }
                }
                if (g && g.length > 0) {
                    var T = g.find((e) => (null == e ? void 0 : e.penaltyType) === a.c7.STAR_GROUP_TIMEOUT);
                    if (T) {
                        l = {
                            visible: true,
                            cost: t.N.price(T.couponAmount, 100)
                        };
                    }
                }
                var L = (0, t.k)(n, 'acgOrderInfo.paymentImgList') || [];
                var S = (0, t.cM)(n);
                var w = (S.acgPaymentDetailList || []).reduce((e, t) => ((e[t.url] = t), e), {});
                that.s({
                    item: S,
                    vipTagUrl: s,
                    payTime: t.N.formatTime(h / 1000, 'YYYY/MM/dd hh:mm:ss'),
                    receiptTime: c ? t.N.formatTime(c / 1000, 'YYYY/MM/dd hh:mm:ss') : '',
                    promiseDeadLine: o,
                    starGroupBar: l,
                    freezeTipBarInfo: {
                        showFreezeTipBar: !!(null == f ? void 0 : f.inFreezePeriod),
                        freezeReason: null == f ? void 0 : f.freezeReason,
                        freezeTipLabel: a.c8[null == f ? void 0 : f.freezeReason]
                    },
                    acgPaymentImageList: L.map((a) => ({
                        url: a,
                        hint: w[a]
                            ? e(
                                  e({}, w[a].identifiedResult !== t.d7.NORMAL ? r : {}),
                                  {},
                                  {
                                      text: w[a].identifiedAmountYuan
                                  }
                              )
                            : null
                    })),
                    fmtAcgMergedNoListStr: y.join('、')
                });
            });
        },
        Wc() {
            var { orderSn: e } = this;
            return (0, a.c9)({
                data: {
                    parent_order_sn: e
                },
                noErrorToast: true
            }).then((e) => {
                var { result: t = {} } = e;
                var { isSelfSiteManager: a, isShareHelpSeller: i, isOwner: r, isSupplyOwner: n } = t;
                this.s({
                    isSiteCommission: a,
                    isShareHelpSell: i,
                    isOwner: r,
                    isSupplyOwner: n
                });
            });
        },
        _onPagePullDownRefresh: (0, t._)(function () {
            return (0, t.a8)(this.initData().catch(t.e));
        }),
        Wd() {
            var { item: e, isSiteCommission: a } = this;
            var i = (0, t.jB)({
                item: e,
                isSiteCommission: a
            });
            var r = (0, t.dd)({
                item: e
            });
            this.s({
                operationControl: i,
                helpSellName: r
            });
        },
        n_() {
            var { item: e } = this;
            this.s({
                showChatBtn: (0, t.de)(e)
            });
        },
        checkPurchaseOrder() {
            var { orderSn: r, item: n, isOwner: s, isSupplyOwner: o } = this;
            if (n.isCopyHelpSellOrder) {
                if (!o) {
                    return;
                }
            } else if (!s) {
                return;
            }
            this.$baseRequest(
                e(
                    e({}, a.ca),
                    {},
                    {
                        data: {
                            parentOrderSn: r
                        }
                    }
                )
            ).then((e) => {
                var a;
                var r;
                var n;
                var s;
                var o = e.result;
                if (o && o.parentOrderSn) {
                    o.pushTime = (0, t.jp)(o.pushTime);
                    o.purchasePayTime = o.purchasePayTime ? (0, t.jp)(o.purchasePayTime) : '待支付';
                    o.afterSalesText = i.P[o.latestAfterSalesStatus];
                    var l = (null !== (r = null === (a = o.operateRecordResponse) || void 0 === a ? void 0 : a.recordList) && void 0 !== r ? r : []).map(
                        (e) => ((e.operateAt = (0, t.jC)(e.operateAt)), e)
                    );
                    var d = l.length;
                    var h = null !== (n = l[0]) && void 0 !== n ? n : {};
                    var c = d >= 2;
                    h.roleName = null !== (s = h.roleName) && void 0 !== s ? s : '';
                    this.s({
                        purchaseOrder: o,
                        isPurchaseOrder: true,
                        showViewMoreBtn: c,
                        latestRecord: h,
                        displayLatest: d > 0,
                        recordList: l
                    });
                }
            });
        },
        We() {
            var { trackingData: e } = this;
            this.doClickLog(e.forwardGroupBtn);
            var { activityNo: a, ownerUserNo: i, displayType: r } = this.item;
            (0, t.bK)(a, {
                ownerUserNo: i,
                displayType: r
            });
        },
        Wf() {
            if ((0, t.dr)('my_supplier', false)) {
                var { purchaseOrder: e } = this;
                (0, t.O)({
                    url: t.L.purchaseOrderDetail,
                    params: {
                        order_sn: e.parentOrderSn
                    }
                });
            } else {
                this.$showToast({
                    title: '无查看权限，请联系团长开通【我的供货商】权限'
                });
            }
        },
        n7() {
            this.eK();
        },
        oh() {
            this.eh();
        },
        Ug() {
            var { trackingData: e } = this;
            this.doClickLog(e.refundBtn);
            this.ep();
        },
        Wg(e, t) {
            if (void 0 === t) {
                t = {};
            }
            var { isCancelFromB: a } = this.item;
            a
                ? this.updateListItem(t)
                : e
                ? setTimeout(() => {
                      this.bc(e);
                  }, 800)
                : this.updateListItem(t);
        },
        handleCancelOrder() {
            var { item: e } = this;
            var { parentOrderSn: a = '', activityNo: i, subActivityType: r } = e;
            (9 === r ? t.jD : t.jE)({
                data: {
                    parent_order_sn: a,
                    activity_no: i
                }
            })
                .then((e) => {
                    if (e) {
                        this.updateListItem({});
                        this.closeCancelOrderDialog();
                        (0, t.h)({
                            title: '订单已取消',
                            icon: 'none'
                        });
                        this.eA();
                    }
                })
                .catch(() => {});
        },
        Uf() {
            var { trackingData: e } = this;
            this.doClickLog((e || {}).cancelBtn);
            this.a_();
        },
        copyOrderSn() {
            var { orderSn: e } = this;
            (0, t.P)({
                data: e
            });
        },
        Wh() {
            this.s({
                showRecordsPanel: true
            });
        },
        Wi() {
            this.s({
                showRecordsPanel: false
            });
        },
        oy() {
            var { orderSn: e, item: a } = this;
            (0, t.T)({
                pageName: 'ktt_order_operation_log',
                params: {
                    order_sn: e,
                    sub_activity_type: a.subActivityType
                }
            });
        },
        Wj() {
            this.s({
                showFreezeExplainDialog: !this.showFreezeExplainDialog
            });
        },
        Wk() {
            this.s({
                showStarPromisePanel: !this.showStarPromisePanel
            });
        },
        uploadPayment(e) {
            var { orderSn: t } = this;
            return this.$baseRequest({
                url: '/api/ktt_order/business/modify/acg/upload_payment',
                data: {
                    parent_order_sn: t,
                    img_list: e
                }
            }).then(() => {
                this.s({
                    acgPaymentImageList: e.map((e) => ({
                        url: e
                    })),
                    showCertificatePanel: false
                });
            });
        },
        _handleDeleteThumbnail: (0, t._)(function (e) {
            var that = this;
            var { acgPaymentImageList: i = [], item: r } = that;
            return (0, t.f)(
                that.$showModal({
                    title: '确定删除图片吗?',
                    content: '操作不可撤销，请谨慎操作'
                }),
                function (t) {
                    if (t.confirm) {
                        that.$showLoading();
                        that.uploadPayment(i.map((e) => e.url).filter((t) => t !== e))
                            .then(() => {
                                that.$hideLoading();
                                that.$showToast({
                                    title: '已删除'
                                });
                                if (r.acgPaymentDetailList) {
                                    that.s({
                                        'item.acgPaymentDetailList': r.acgPaymentDetailList.filter((t) => t.url !== e)
                                    });
                                }
                            })
                            .catch(() => {
                                that.$hideLoading();
                            });
                    }
                }
            );
        }),
        deleteThumbnailByUrl(e) {
            var { target: a } = (0, t.g)(e);
            this._handleDeleteThumbnail(a.url);
        },
        deleteThumbnail(e) {
            var { index: a } = (0, t.g)(e);
            this._handleDeleteThumbnail(this.acgPaymentImageList[a].url);
        },
        chooseImg: (0, t._)(function () {
            var { acgPaymentImageList: e } = this;
            var a = 30 - e.length;
            return a <= 0
                ? []
                : (0, t.f)(
                      (0, t.as)({
                          count: a,
                          sizeType: ['original', 'compressed'],
                          sourceType: ['album', 'camera']
                      }).catch(() => ({})),
                      function (e) {
                          var { tempFilePaths: t = [] } = e;
                          return t;
                      }
                  );
        }),
        previewGalleries(e) {
            var { acgPaymentImageList: a } = this;
            var { index: i } = (0, t.g)(e);
            t.w.previewImage({
                current: a[i].url,
                urls: a.map((e) => e.url)
            });
        },
        addThumbnail: (0, t._)(function () {
            var that = this;
            return (0, t.f)(that.chooseImg().catch(t.e), function (a) {
                if (!((a = a || []).length <= 0)) {
                    var i = [];
                    that.$showLoading({
                        mask: true
                    });
                    var r = [];
                    return (0, t.n)(
                        (0, t.fv)(a.entries(), function (e) {
                            var [a, n] = e;
                            return (0, t.f)(
                                (0, t.at)({
                                    filePath: n
                                }).catch(t.e),
                                function (e) {
                                    var { originUrl: t } = e || {};
                                    t
                                        ? i.push({
                                              url: t
                                          })
                                        : r.push(a);
                                }
                            );
                        }),
                        function () {
                            if (r.length > 0) {
                                var a = r.reduce((e, t) => (e ? e + '、' + (t + 1) : t + 1), '');
                                that.$showToast({
                                    title: '第' + a + '张图片存在违规信息，请重新上传',
                                    duration: 2000
                                });
                            }
                            i = i.filter((e) => e.url);
                            var { acgPaymentImageList: n } = that;
                            var s = [...n, ...i];
                            return (0, t.f)(that.uploadPayment(s.map((e) => e.url)).catch(t.e), function () {
                                that.$hideLoading();
                            });
                        }
                    );
                }
            });
        }),
        clickPaymentTipsBtn() {
            (0, t.O)({
                url: t.L.acgPaymentTips
            });
        },
        Wl(e) {
            var { key: a } = (0, t.g)(e);
            var i = Number(a);
            this.eG({
                detail: {
                    targetOrderStatus: i
                }
            });
        },
        Wm() {
            var e;
            var { activityNo: a } = this.item;
            null === (e = this.$currentPage) ||
                void 0 === e ||
                e.$eventChannel.onceOnShow(18, () => {
                    this._onPagePullDownRefresh();
                });
            (0, t.O)({
                url: t.L.acgOrderBillUpload,
                params: {
                    activity_no: a
                }
            });
        }
    }
});
</script>
<style>
.lu .ll {
    color: #fa5151;
}
.e5 {
    height: 44rpx;
    width: 44rpx;
}
.ado,
.e5 {
    flex-shrink: 0;
}
.ado {
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    width: 50rpx;
}
.gm .aiy {
    background-color: #fff;
}
.gm .fl {
    background-color: #f0f0f0;
    height: 24rpx;
}
.gm .g6r {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    height: 0;
    width: 100%;
}
.gm .g6i {
    position: fixed;
    width: 100%;
    z-index: 99;
}
.gm .h3y {
    align-items: center;
    background-color: #fff9e4;
    color: #a34f00;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    line-height: 34rpx;
    padding: 0 20rpx 0 24rpx;
}
.gm .h3y .cnl {
    flex-grow: 1;
}
.gm .h3y .h1q {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5e65.png.slim.png');
    height: 30rpx;
    width: 186rpx;
}
.gm .h3y .ev,
.gm .h3y .h1q {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
}
.gm .h3y .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    height: 48rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.gm .g6j {
    opacity: 0;
    width: 100%;
}
.gm .h3z {
    align-items: center;
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 72rpx;
    padding-left: 19rpx;
    width: 100%;
}
.gm .h3z .h30 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b71b.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    width: 36rpx;
}
.gm .h3z .c39 {
    color: #151516;
    font-size: 26rpx;
    margin-left: 9rpx;
}
.gm .h3z .h31 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d9a8.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 36rpx 36rpx;
    height: 100%;
    width: 54rpx;
}
.gm .btj {
    padding: 0 32rpx 28rpx;
    position: relative;
}
.gm .btj .h32 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    left: 0;
    position: absolute;
    right: 0;
    top: 100rpx;
}
.gm .btj .h33 {
    align-items: center;
    display: flex;
    height: 100rpx;
    justify-content: space-between;
    margin-bottom: 30rpx;
}
.gm .btj .h33 .amm {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.gm .btj .h33 .amn {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
}
.gm .btj .h33 .amn .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    height: 28rpx;
    width: 24rpx;
}
.gm .h34 .bun {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    padding: 32rpx;
}
.gm .h34 .bun .alq {
    display: flex;
    flex-shrink: 0;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 36rpx;
}
.gm .h34 .bun .alq .ajo {
    color: #ff6722;
}
.gm .h34 .bun .e7_ {
    color: #9c9c9c;
    font-size: 28rpx;
    line-height: 36rpx;
    margin-left: 16rpx;
    word-break: break-all;
}
.gm .h34 .h1s {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    padding: 24rpx 32rpx;
}
.gm .h34 .h1s .left {
    align-items: center;
    display: flex;
    overflow: hidden;
}
.gm .h34 .h1s .left .h {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 48rpx;
    overflow: hidden;
    width: 48rpx;
}
.gm .h34 .h1s .left .ahj {
    align-items: center;
    display: flex;
    margin-left: 8rpx;
    min-width: 0;
}
.gm .h34 .h1s .left .ahj .g4 {
    color: #151516;
    font-size: 28rpx;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gm .h34 .h1s .left .ahj .e7_ {
    color: #9c9c9c;
    flex-shrink: 0;
    font-size: 26rpx;
    margin-left: 8rpx;
}
.gm .h34 .h1s .right {
    align-items: center;
    display: flex;
}
.gm .h34 .h1s .right .ado {
    margin-left: 0;
}
.gm .h34 .h1s .right .e5 {
    margin-left: 10rpx;
}
.gm .h34 .h35 {
    padding: 24rpx 32rpx;
}
.gm .h34 .h35 .dy {
    align-items: center;
    display: flex;
    margin-bottom: 32rpx;
}
.gm .h34 .h35 .dy .h {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 64rpx;
    overflow: hidden;
    width: 64rpx;
}
.gm .h34 .h35 .dy .ahj {
    align-items: flex-end;
    display: flex;
    min-width: 0;
}
.gm .h34 .h35 .dy .ahj .g4 {
    color: #151516;
    font-size: 32rpx;
    margin-left: 12rpx;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gm .h34 .h35 .dy .ahj .gcy {
    color: #9c9c9c;
    flex-shrink: 0;
    font-size: 28rpx;
}
.gm .h34 .h35 .dy .ado {
    margin-left: 4rpx;
}
.gm .h34 .h35 .dy .e5 {
    margin-left: 10rpx;
}
.gm .h34 .h35 .h36 {
    margin-bottom: 32rpx;
}
.gm .h34 .vz {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx;
}
.gm .h34 .vz .dkl {
    align-items: center;
    display: flex;
    justify-content: space-between;
}
.gm .h34 .vz .dkl .left {
    color: #9c9c9c;
    flex-shrink: 0;
    font-size: 24rpx;
    line-height: 1;
    white-space: nowrap;
}
.gm .h34 .vz .dkl .right {
    align-items: flex-end;
    display: flex;
    font-size: 28rpx;
    line-height: 1;
}
.gm .h34 .vz .dkl .right .abh {
    color: #58595b;
}
.gm .h34 .vz .dkl .right .h2l {
    align-items: flex-end;
    color: #151516;
    display: flex;
}
.gm .h34 .vz .dkl .right .h2l .ajo {
    color: #ff6722;
    font-size: 32rpx;
    line-height: 1;
}
.gm .h34 .vz .dkl .right.ant text,
.gm .h34 .vz .dkl .right.ant v,
.gm .h34 .vz .dkl .right.ant view {
    color: #9c9c9c !important;
}
.gm .h34 .vz .h37 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-top: 12rpx;
    text-align: right;
    width: 100%;
}
.gm .h38 {
    background-color: #fff;
    padding: 32rpx;
}
.gm .ei0 {
    align-items: center;
    display: flex;
    font-size: 28rpx;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.gm .ei0 .xz {
    color: #151519;
    max-width: 510rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.gm .ei0 .btn {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    line-height: 1;
}
.gm .ei0 .btn .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ab58.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 4rpx;
    width: 18rpx;
}
.fhn .t {
    align-items: center;
    border-bottom: 1px solid #f5f5f5;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    height: 88rpx;
    line-height: 32rpx;
    padding: 0 32rpx;
}
.fhn .ah- {
    padding: 32rpx;
}
.fhn .ah- .beq {
    align-items: center;
    display: flex;
    font-size: 28rpx;
    height: 28rpx;
    line-height: 28rpx;
}
.fhn .ah- .beq .left {
    color: #58595b;
    flex-basis: 140rpx;
    flex-shrink: 0;
    margin-right: 16rpx;
}
.fhn .ah- .beq .right {
    align-items: center;
    display: flex;
}
.fhn .ah- .beq .right .f3x {
    border-radius: 4rpx;
    height: 40rpx;
    margin-right: 8rpx;
    position: relative;
    width: 40rpx;
}
.fhn .ah- .beq .right .f3x::after {
    background-color: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    left: 0;
    position: absolute;
    right: 0;
    top: 0;
}
.fhn .ah- .beq .right .f3y {
    margin-right: 16rpx;
    max-width: 196rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.fhn .ah- .beq .right .ado {
    border-radius: 4rpx;
    height: 28rpx;
    margin-right: 8rpx;
    overflow: hidden;
    width: 56rpx;
}
.fhn .ah- .beq .right .f3z {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 4rpx;
    color: #58595b;
    flex-shrink: 0;
    font-size: 24rpx;
    line-height: 24rpx;
    margin-left: 8rpx;
    padding: 6rpx 12rpx;
}
.fhn .ah- .beq .h39 {
    align-self: baseline;
}
.fhn .ah- .beq .h3_ {
    display: inline-block;
    line-height: 150%;
}
.fhn .ah- .beq .h3_ .h3- {
    color: #07c160;
    font-size: 28rpx;
    font-size: 26rpx;
    font-weight: 400;
    height: 40rpx;
    line-height: 40rpx;
    width: 168rpx;
}
.fhn .ah- .beq .h4a {
    display: inline-block;
    max-width: 196rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    vertical-align: bottom;
    white-space: nowrap;
}
.fhn .ah- .beq:not(:last-of-type) {
    margin-bottom: 28rpx;
}
.f2t .h4b {
    display: flex;
    justify-content: space-between;
}
.f2t .h4b .right {
    align-items: center;
    display: flex;
    font-weight: 400;
}
.f2t .h4b .right .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    height: 28rpx;
    margin-left: 6rpx;
    width: 24rpx;
}
.f2t .h4b .h4c {
    color: #58595b;
    font-size: 30rpx;
}
.f2t .h4b .gcs {
    color: #9c9c9c;
    font-size: 28rpx;
}
.bis {
    height: 92rpx;
}
.ha {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    padding: 16rpx 32rpx;
    position: fixed;
    right: 0;
}
.g6u,
.ha {
    background-color: #fff;
}
.g6u {
    padding-bottom: 32rpx;
}
.g6u .amw {
    align-items: flex-end;
    display: flex;
    margin-top: -18rpx;
    padding-left: 32rpx;
}
.g6u .amw .left {
    flex-shrink: 0;
    margin-right: 32rpx;
    padding-top: 18rpx;
}
.g6u .amw .g6v {
    flex: 1;
    font-size: 0;
    width: 100rpx;
}
.g6u .amw .list-container {
    align-items: center;
    display: inline-flex;
    flex-wrap: nowrap;
    padding-right: 48rpx;
    padding-top: 18rpx;
}
.g6u .amw .list-container .boa {
    margin-right: 32rpx;
}
.g6u .amw .list-container .boa:last-child {
    margin-right: 0;
}
.g6u .g6w {
    height: 96rpx;
    justify-content: space-between;
    padding-left: 32rpx;
    padding-right: 32rpx;
}
.g6u .g6w,
.g6u .g6w .left {
    align-items: center;
    display: flex;
}
.g6u .g6w .g6x {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    margin-right: 8rpx;
}
.g6u .g6w image {
    display: block;
    height: 34rpx;
    width: 64rpx;
}
.g6u .g6w .right {
    align-items: center;
    display: flex;
}
.g6u .g6w .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/ab58.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 4rpx;
    width: 18rpx;
}
.g6u .g6w .g6y {
    align-items: center;
    color: var(--theme-color-green, #07c160);
    display: flex;
    font-size: 28rpx;
}
.g6u .g6w .g6y.g6z {
    color: #fa5151;
}
.h4d {
    background: #fff9e4;
    color: #ff6722;
    font-size: 26rpx;
    height: 70rpx;
    line-height: 70rpx;
    padding-left: 32rpx;
}
.g60 {
    background-color: #fff;
    display: flex;
    flex-direction: column;
    height: 80vh;
}
.g60 .dd {
    flex: 1;
    height: 30vh;
}
@import '@/packageToB/pages/orderDetailB/b/a.css';
@import '@/c/b2/b.css';
</style>
