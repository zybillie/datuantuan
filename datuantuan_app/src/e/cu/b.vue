<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="goodsImg" v-if="false">
            <v class="alb">
                <j>
                    <g :quality="100" :src="order.thumbUrl || DEFAULT_GOODS_IMG"></g>
                </j>
                <v class="ald" v-if="order.isGift">赠品</v>
                <v class="alc" v-if="!item.isOrderCancel && orderUtils.getGoodsNumberDetailForCList(order, item.aggregateStatus === ORDER_STATUS.CANCEL, SHIPPING_STATUS)">
                    {{ orderUtils.getGoodsNumberDetailForCList(order, item.aggregateStatus === ORDER_STATUS.CANCEL, SHIPPING_STATUS) }}
                </v>
            </v>
        </block>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="chatBtn" v-if="false">
            <v @tap.native.stop.prevent="q8" class="e5" v-if="!isToPay">
                <v class="ak-" v-if="callHintVisible">
                    点击可联系团长
                    <v @tap.native.stop.prevent="handleCloseCallHint" class="ala"></v>
                </v>
            </v>
        </block>
        <v class="ads" :style="'min-height: ' + (item.displayType === DISPLAY_TYPE.localLifeServer ? 400 : 530) + 'rpx;'">
            <e @onImpr="nR"></e>
            <v class="alf" v-if="isToPay && !isClosed && item.subActivityType !== 9">
                请在
                <cx @end="autoCloseOrder" :endTime="item.payTimeout" externalClass="alg"></cx>
                内支付，过期订单自动关闭
            </v>
            <v class="ale" v-if="!lazyRender || impred">
                <v @tap.native="qN" class="abe">
                    <v
                        @tap.native.stop.prevent="parseEventDynamicCode($event, toReceiveView ? 'toggleSelect' : 'qN')"
                        :class="'t ' + (item.displayType === DISPLAY_TYPE.wheel ? 'alh' : '')"
                        :data-source="FORWARD_SOURCE.TITLE"
                    >
                        <v class="ali" v-if="toReceiveView">
                            <m :select="selected"></m>
                        </v>
                        <v class="r7">
                            <v class="alj" v-if="item.isMallActivityNo || item.displayType === DISPLAY_TYPE.pointMall">
                                <v class="alk">
                                    <j>
                                        <g lazyLoad externalClass="h" mode="aspectFill" :resizeWidth="64" :src="item.ownerAvatar"></g>
                                    </j>
                                </v>
                                <v class="all">
                                    <v class="alm" v-if="item.isMallActivityNo">
                                        <v class="aln" :style="captainInfoStyle.nameMaxWidth">
                                            {{ item.ownerNickName }}的小店
                                            <v class="ak5 ak6" :style="captainInfoStyle.nameMaxLeft" v-if="captainInfoStyle.nameMaxLeft"></v>
                                        </v>
                                        <v @tap.native.stop.prevent="q8" class="e5" v-if="!isToPay && !toReceiveView">
                                            <v class="ak-" v-if="callHintVisible">
                                                点击可联系团长
                                                <v @tap.native.stop.prevent="handleCloseCallHint" class="ala"></v>
                                            </v>
                                        </v>
                                    </v>
                                    <v class="alm" v-else-if="item.displayType === DISPLAY_TYPE.pointMall">
                                        <v class="aln" :style="captainInfoStyle.nameMaxWidth">
                                            {{ item.ownerNickName }}的积分商城
                                            <v class="ak5 ak6" :style="captainInfoStyle.nameMaxLeft" v-if="captainInfoStyle.nameMaxLeft"></v>
                                        </v>
                                        <!-- parse <template is="chatBtn" :data="{isToPay:isToPay,callHintVisible:callHintVisible}"></template> -->
                                        <block name="chatBtn">
                                            <v @tap.native.stop.prevent="q8" class="e5" v-if="!isToPay">
                                                <v class="ak-" v-if="callHintVisible">
                                                    点击可联系团长
                                                    <v @tap.native.stop.prevent="handleCloseCallHint" class="ala"></v>
                                                </v>
                                            </v>
                                        </block>
                                    </v>
                                    <v class="alo">{{ item.confirmAtStr }}</v>
                                </v>
                            </v>
                            <v class="alr" v-else-if="item.displayType === DISPLAY_TYPE.localLifeServer">
                                <j>
                                    <g lazyLoad externalClass="h" mode="aspectFill" :resizeWidth="56" :src="item.ownerAvatar"></g>
                                </j>
                                <v class="g4" :style="captainInfoStyle.nameMaxWidth">
                                    {{ item.ownerNickName }}
                                    <v class="ak5 ak7" :style="captainInfoStyle.nameMaxLeft" v-if="captainInfoStyle.nameMaxLeft"></v>
                                </v>
                                <!-- parse <template is="chatBtn" :data="{isToPay:isToPay,callHintVisible:callHintVisible}"></template> -->
                                <block name="chatBtn" v-if="false">
                                    <v @tap.native.stop.prevent="q8" class="e5" v-if="!isToPay">
                                        <v class="ak-" v-if="callHintVisible">
                                            点击可联系团长
                                            <v @tap.native.stop.prevent="handleCloseCallHint" class="ala"></v>
                                        </v>
                                    </v>
                                </block>
                            </v>
                            <block v-else>
                                <v class="alp" v-if="item.displayType !== DISPLAY_TYPE.wheel">
                                    <block v-if="item.participateNo > 0">
                                        <text class="lj">跟团号:</text>
                                        <text class="alq">{{ item.participateNo }}</text>
                                    </block>
                                    <text class="lj" v-else>暂无跟团号</text>
                                </v>
                                <v class="alo">{{ item.confirmAtStr }}</v>
                            </block>
                        </v>
                        <v class="als">
                            <c0 :status="isClosed ? -1 : item.aggregateStatus"></c0>
                        </v>
                    </v>
                    <v class="alt"></v>
                    <v
                        class="alu"
                        v-if="!(item.isMallActivityNo || item.displayType === DISPLAY_TYPE.pointMall || item.displayType === DISPLAY_TYPE.localLifeServer) && showActivity"
                    >
                        <v @tap.native.stop.prevent="q4" class="left">
                            <v class="alv">
                                <j>
                                    <g lazyLoad externalClass="h" mode="aspectFill" :resizeWidth="48" :src="item.ownerAvatar"></g>
                                </j>
                            </v>
                            <v class="alw" :style="captainInfoStyle.nameMaxWidth">
                                {{ item.ownerNickName }}
                                <v class="ak5" :style="captainInfoStyle.nameMaxLeft" v-if="captainInfoStyle.nameMaxLeft"></v>
                            </v>
                            <!-- parse <template is="chatBtn" :data="{isToPay:isToPay,callHintVisible:callHintVisible}"></template> -->
                            <block name="chatBtn" v-if="false">
                                <v @tap.native.stop.prevent="q8" class="e5" v-if="!isToPay">
                                    <v class="ak-" v-if="callHintVisible">
                                        点击可联系团长
                                        <v @tap.native.stop.prevent="handleCloseCallHint" class="ala"></v>
                                    </v>
                                </v>
                            </block>
                        </v>
                        <v @tap.native.stop.prevent="q6" class="right">
                            <v class="alx" :style="captainInfoStyle.titleMaxWidth">
                                <v class="no" v-if="item.subActivityType === SUB_ACTIVITY_TYPE.SIGN_UP">报名</v>
                                <v class="aly" v-else-if="item.subActivityType === SUB_ACTIVITY_TYPE.LOTTERY">抽奖</v>
                                <v class="aly" v-else-if="item.subActivityType === SUB_ACTIVITY_TYPE.TEST">测评</v>
                                <v class="xz">{{ item.activityTitle }}</v>
                                <v class="ak5" :style="captainInfoStyle.titleMaxLeft" v-if="captainInfoStyle.titleMaxLeft"></v>
                            </v>
                            <v class="d"></v>
                        </v>
                    </v>
                    <v :class="'alz ' + (item.isOrderCancel ? 'al0' : '')">
                        <scroll-view enableFlex scrollX class="amb" v-if="subOrderList && subOrderList.length > 1">
                            <v :class="'amd ' + (!item.isOrderCancel && order.isCancel ? 'al0' : '')" v-for="(order, index) in subOrderList" :key="index">
                                <!-- parse <template is="goodsImg" :data="{subOrderItem:order,item:item,SHIPPING_STATUS:SHIPPING_STATUS}"></template> -->
                                <block name="goodsImg">
                                    <v class="alb">
                                        <j>
                                            <g :quality="100" :src="order.thumbUrl || DEFAULT_GOODS_IMG"></g>
                                        </j>
                                        <v class="ald" v-if="order.isGift">赠品</v>
                                        <v
                                            class="alc"
                                            v-if="
                                                !item.isOrderCancel && orderUtils.getGoodsNumberDetailForCList(order, item.aggregateStatus === ORDER_STATUS.CANCEL, SHIPPING_STATUS)
                                            "
                                        >
                                            {{ orderUtils.getGoodsNumberDetailForCList(order, item.aggregateStatus === ORDER_STATUS.CANCEL, SHIPPING_STATUS) }}
                                        </v>
                                    </v>
                                </block>

                                <v class="ai0">
                                    {{ order.goodsName }}
                                    <block v-if="order.goodsSpecification">({{ order.goodsSpecification || '' }})</block>
                                </v>

                                <v class="ame">+{{ order.goodsNumber }}件</v>
                            </v>
                            <v class="amc"></v>
                        </scroll-view>
                        <v class="al6" v-else-if="item.displayType === DISPLAY_TYPE.wheel">
                            <v class="al7">
                                <v class="al8">转盘奖品</v>
                                <v class="al9">{{ subOrderList[0].goodsName }}</v>
                            </v>
                            <v class="wheel-order-item__right">
                                <v class="al_">¥{{ item.orderAmountStr }}</v>
                            </v>
                        </v>
                        <v :class="'al- ' + (!item.isOrderCancel && subOrderList[0].isCancel ? 'al0' : '')" v-else-if="item.displayType === DISPLAY_TYPE.localLifeServer">
                            <!-- parse <template is="goodsImg" :data="subOrderItem:subOrderList[0],item:item,SHIPPING_STATUS:SHIPPING_STATUS"></template> -->
                            <block name="goodsImg" v-if="false">
                                <v class="alb">
                                    <j>
                                        <g :quality="100" :src="order.thumbUrl || DEFAULT_GOODS_IMG"></g>
                                    </j>
                                    <v class="ald" v-if="order.isGift">赠品</v>
                                    <v
                                        class="alc"
                                        v-if="!item.isOrderCancel && orderUtils.getGoodsNumberDetailForCList(order, item.aggregateStatus === ORDER_STATUS.CANCEL, SHIPPING_STATUS)"
                                    >
                                        {{ orderUtils.getGoodsNumberDetailForCList(order, item.aggregateStatus === ORDER_STATUS.CANCEL, SHIPPING_STATUS) }}
                                    </v>
                                </v>
                            </block>
                            <v class="ai0">{{ subOrderList[0].goodsName }}</v>
                        </v>
                        <v :class="'ama ' + (!item.isOrderCancel && subOrderList[0].isCancel ? 'al0' : '')" v-else>
                            <!-- parse <template is="goodsImg" :data="subOrderItem:subOrderList[0],item:item,SHIPPING_STATUS:SHIPPING_STATUS"></template> -->
                            <block name="goodsImg" v-if="false">
                                <v class="alb">
                                    <j>
                                        <g :quality="100" :src="order.thumbUrl || DEFAULT_GOODS_IMG"></g>
                                    </j>
                                    <v class="ald" v-if="order.isGift">赠品</v>
                                    <v
                                        class="alc"
                                        v-if="!item.isOrderCancel && orderUtils.getGoodsNumberDetailForCList(order, item.aggregateStatus === ORDER_STATUS.CANCEL, SHIPPING_STATUS)"
                                    >
                                        {{ orderUtils.getGoodsNumberDetailForCList(order, item.aggregateStatus === ORDER_STATUS.CANCEL, SHIPPING_STATUS) }}
                                    </v>
                                </v>
                            </block>
                            <v class="ai0">
                                {{ subOrderList[0].goodsName }}
                                <block v-if="subOrderList[0].goodsSpecification">({{ subOrderList[0].goodsSpecification || '' }})</block>
                            </v>
                        </v>
                        <v class="al5" v-if="item.displayType === DISPLAY_TYPE.localLifeServer">
                            <v class="al2">￥{{ subOrderList[0].goodsAmountStr }}</v>
                        </v>
                        <v class="al1" v-else-if="item.displayType !== DISPLAY_TYPE.wheel">
                            <v class="al2">
                                <text class="vn" v-if="item.subActivityType === 9">应付</text>
                                ￥{{ item.orderAmountStr }}
                            </v>
                            <v class="al3">共{{ item.subActivityType === 9 ? item.validGoodsQuantity : item.goodsNumber }}件</v>
                            <v class="al4" v-if="subOrderList.length >= 4"></v>
                        </v>
                    </v>
                    <v class="amf" v-if="item.displayType === DISPLAY_TYPE.localLifeServer">
                        <v class="alo">{{ item.confirmAtStr }}</v>
                        <v class="al3">共{{ item.goodsNumber }}件</v>
                        <v class="al2">
                            实收
                            <text>¥{{ item.orderAmountStr }}</text>
                        </v>
                    </v>
                </v>
                <v class="amg" v-if="item.gameplayOrderGroupInfo">
                    <v class="left">
                        <v class="uq">
                            <g
                                lazyLoad
                                externalClass="amh"
                                mode="aspectFill"
                                :resizeWidth="48"
                                :src="userItem.avatar"
                                v-for="(userItem, index) in item.gameplayOrderGroupInfo.joinGroupUsers"
                                :key="index"
                            ></g>
                            <v class="ami" v-if="item.gameplayOrderGroupInfo.remainGroupNum > 0"></v>
                        </v>
                        <v class="amj">
                            <v class="amk">{{ groupBuyUtil.getGroupStatusText(item.gameplayOrderGroupInfo, GROUP_BUY_ORDER_STATUS) }}</v>
                            <v class="kd" v-if="item.gameplayOrderGroupInfo.groupStatus === GROUP_BUY_ORDER_STATUS.ONGOING && showGroupBuyCountDown">
                                还剩
                                <cz @onTimeEnd="handleCountDownEnd" :endTime="item.gameplayOrderGroupInfo.expireTime" secAccuracy="1"></cz>
                            </v>
                        </v>
                    </v>
                    <button
                        @tap="groupBuyShare"
                        class="right"
                        :data-info="dataShareInfo"
                        openType="share"
                        v-if="item.gameplayOrderGroupInfo.groupStatus === GROUP_BUY_ORDER_STATUS.ONGOING"
                    >
                        邀请好友
                    </button>
                </v>
                <v class="ak9" v-if="item.displayType !== DISPLAY_TYPE.localLifeServer">
                    <v @tap.native.stop.prevent="od" class="aml">
                        <v class="amm">{{ item.expressName }}</v>
                        <v class="amn" v-if="item.logisticsList && item.logisticsList.length">
                            共{{ item.logisticsList.length }}个包裹，查看物流
                            <v class="ev"></v>
                        </v>
                        <v class="amn" v-else-if="noteMessage">
                            查看
                            <v class="ev"></v>
                        </v>
                    </v>
                    <v @tap.native.stop.prevent="od" class="amo" v-if="item.logisticsList.length && !item.logisticTraceShowStatus">
                        <v class="amp" v-if="logisticsIndex < 3" v-for="(logisticsItem, logisticsIndex) in item.logisticsList" :key="logisticsIndex">
                            <v class="zr">
                                <text style="color: #07c160">【{{ logisticsItem.showTrace ? logisticsItem.traceStatusName : '已发货' }}】</text>
                                <block v-if="item.logisticsList.length > 1">
                                    <text>包裹{{ logisticsIndex + 1 }}</text>
                                    <text class="amq"></text>
                                </block>
                                <text>{{ logisticsItem.shippingCompany || '无配送方' }}：</text>
                                <text>{{ logisticsItem.description || '暂无物流信息' }}</text>
                            </v>
                        </v>
                    </v>
                    <v @tap.native.stop.prevent="od" class="amo" v-else-if="noteMessage">
                        <v class="amp">
                            <v class="zr">{{ noteMessage }}</v>
                        </v>
                    </v>
                    <v class="amr gn" :data-site-no="item.selfPickSiteNo" v-if="item.selfPickSiteNo && item.shippingStatus !== SHIPPING_STATUS.RECEIVED">
                        <v class="ams vy">
                            <text>自提点: {{ item.selfPickUpSiteName }}</text>
                            <v
                                @tap.native.stop.prevent="call($event, { phone: item.selfPickUpContactMobile })"
                                class="ak_"
                                :data-phone="item.selfPickUpContactMobile"
                                v-if="item.selfPickUpContactMobile"
                            ></v>
                        </v>
                        <v class="h8h vy" v-if="item.selfPickUpAddress">
                            <text>{{ item.selfPickUpAddress }}</text>
                        </v>
                    </v>
                    <v class="amy">
                        <v class="amz vy" v-if="item.acgExclusiveNickName">
                            <v class="am0">
                                <text class="lj">团内昵称:</text>
                                <text>{{ item.acgExclusiveNickName }}</text>
                            </v>
                            <v class="am2"></v>
                            <v @tap.native.stop.prevent="handleAcgNickname" class="zj"></v>
                        </v>
                    </v>
                    <c6 :appointmentTime="item.appointmentTime" @update="updateItem" :parentOrderSn="item.parentOrderSn"></c6>
                    <v class="amy">
                        <v class="amz vy">
                            <v class="am0">
                                <text class="lj">团员备注:</text>
                                <text class="am1" v-if="item.buyerMemo">{{ item.buyerMemo }}</text>
                                <text v-else>无备注</text>
                            </v>
                            <block v-if="!isToPay && !toReceiveView">
                                <v class="am2"></v>
                                <v @tap.native.stop.prevent="showRemarkDialog" class="zj"></v>
                            </block>
                        </v>
                        <v class="vy" v-if="item.businessNote">
                            团长备注:
                            <text class="am3">{{ item.businessNote }}</text>
                        </v>
                        <c_ :businessRemarkMediaList="item.businessRemarkMediaList"></c_>
                    </v>
                </v>
                <v @tap.native="qN" class="am4" v-if="item.aggregateStatus === ORDER_STATUS.TO_PAY && item.acgPaymentDetailList && item.acgPaymentDetailList.length">
                    <v class="left">
                        凭证已智能识别
                        <text class="y5">({{ item.acgPaymentDetailList.length }})</text>
                    </v>
                    <v class="right">
                        查看凭证
                        <v class="ev"></v>
                    </v>
                </v>
                <v class="rj" v-if="isToPay && !isClosed && item.subActivityType !== 9">
                    <e @onImpr="re" observerClass="am5"></e>
                    <v class="am_">
                        <v @tap.native="rc" class="btn bk1">关闭订单</v>
                        <v @tap.native="handlePay" class="btn call-captain">去支付￥{{ item.orderAmountStr }}</v>
                    </v>
                </v>
                <v class="rj" v-if="!isToPay && btnList.length > 0">
                    <v class="am_">
                        <v @tap.native.stop.prevent="showMoreBtn" class="am-" v-if="moreBtnList.length > 0">
                            更多
                            <bq @close="hideMoreBtn" popoverClass="of" v-if="showMoreBtnList">
                                <v @tap.native.stop.prevent="doNothing" class="og">
                                    <v @tap.native.stop.prevent="handleBtnClick($event, { btn })" class="oh" :data-btn="btn" v-for="(btn, index) in moreBtnList" :key="index">
                                        {{ btn.title }}
                                    </v>
                                </v>
                            </bq>
                        </v>
                        <v class="ana">
                            <v
                                @tap.native.stop.prevent="handleBtnClick($event, { btn })"
                                :class="'btn __' + (btn.active && btn.isLast ? 'green' : '')"
                                :data-btn="btn"
                                v-for="(btn, index) in btnList"
                                :key="index"
                            >
                                <v class="anb" v-if="btn.isShare"></v>

                                {{ item.subActivityType === SUB_ACTIVITY_TYPE.TEST ? btn.specialTitle || btn.title : btn.title }}

                                <e :log="btn.log" observerClass="anj" v-if="btn.impr"></e>

                                <block v-if="btn.isShare && postRewardAmountYuan && !hidePostRewardTip">
                                    <v class="anc">
                                        <e useNew @onImpr="handlePostRewardTipImpr" observerClass="and">
                                            <v>{{ postRewardAmountYuan }}元晒单奖励待领取</v>
                                            <v @tap.native.stop.prevent="closePostRewardTip" class="bq"></v>
                                        </e>
                                    </v>
                                    <v class="ane"></v>
                                </block>

                                <block v-if="afterSaleDesc">
                                    <v class="anf" v-if="btn.key === BTN_TYPE.AFTER_SALES_DETAIL || btn.key === BTN_TYPE.APPLY_AFTER_SALES"></v>
                                </block>

                                <block v-else-if="promiseDeadLine">
                                    <v class="anf" v-if="btn.key === BTN_TYPE.BUY_MORE"></v>
                                </block>
                            </v>
                        </v>
                    </v>
                    <v @tap.native="showAfterSalesDetail" :class="'am6 ' + (item.afterSalesStatus === AFTER_SALES_STATUS.RETURN_GOODS_WAITING ? 'lz' : '')" v-if="afterSaleDesc">
                        <v>{{ afterSaleDesc }}</v>
                        <v class="am8"></v>
                    </v>
                    <v class="am7" v-else-if="promiseDeadLine">
                        <block v-if="item.isPreSell">
                            预售
                            <v class="am9"></v>
                        </block>
                        <v>{{ promiseDeadLine }}</v>
                    </v>
                </v>
            </v>
        </v>
        <c1 @close="aV" @confirm="handleSelectReason" :show="orderCloseReasonPanelVisible" v-if="orderCloseReasonPanelVisible"></c1>
        <!-- parse <include src="../db/a.wxml"></include> -->
        <block>
            <c2
                @close="closeProfileDialog"
                @fail="profileFail"
                @success="profileSuccess"
                :isModal="profileDialogIsModal"
                :scene="profileScene"
                :text="profileText"
                :title="profileTitle"
                v-if="showProfilePickDlg"
            ></c2>
        </block>
        <c3 :id="'orderReceiveModal-' + item.parentOrderSn" :modalId="'_receiveModal-' + item.parentOrderSn" v-if="showOrderReceiveModal"></c3>
        <c4
            @shijuanbaoRefresh="rj"
            @shijuanbaoTimeEnd="rk"
            @close="rl"
            :couponInfo="localLifeCouponDialog.couponInfo"
            :goodsInfo="localLifeCouponDialog.goodsInfo"
            v-if="localLifeCouponDialog.show"
        ></c4>
        <c5 @close="onLocalLifeCouponAppointmentClose" @update="updateItem" :parentOrderSn="item.parentOrderSn" v-if="isShowLocalLifeCouponAppointmentPopup"></c5>
        <i customWXContentSlot overDialog wxModal id="confirmLocallifeModal">
            <v class="ank">
                <v class="anl">
                    为保障您的权益，请
                    <text>确认享受服务后兑换</text>
                    ，兑换后的权益问题请联系团长
                </v>
                <v class="anm">
                    <j externalClass="ann" :src="subOrderList[0].thumbUrl || DEFAULT_GOODS_IMG"></j>
                    <v class="ano">
                        <v class="anp">{{ subOrderList[0].goodsName }}</v>
                        <v class="anq">共{{ item.goodsNumber }}件</v>
                        <v class="anr">¥{{ subOrderList[0].goodsAmountStr }}</v>
                    </v>
                </v>
            </v>
        </i>
        <h useWxShareImageMenu @save="saveQrCode" :shareImage="qrCodeData" :show="showQrCode" v-if="showQrCode"></h>
        <c7 @cancelAll="bg" @cancelSingle="bf" @hide="ba" :subActivityType="item.subActivityType" v-if="chooseCancelDialogVisible"></c7>
        <c8 toC @close="be" @confirm="bb" :item="item" v-if="singleCancelDialogVisible"></c8>
        <c9 :afterFullRefund="false" @cancel="closeCancelOrderDialog" @confirm="handleCancelOrder" :subActivityType="item.subActivityType" v-if="cancelOrderDialogVisible"></c9>
    </view>
</template>

<script>
import j from '../b6/b';
import __wtu_imp_g from '../bz/d';
import __wtu_imp_e from '../b1/b';
import cz from '../bl/a';
import c0 from '../c0/a';
import c1 from '../w/a';
import cx from '../0/a';
import c2 from '../db/c';
import bq from '../c6/a';
import m from '../b4/c/a';
import c3 from '../cx/a';
import __wtu_imp_i from '../cl/b';
import c4 from '../../mainAsy/a/cg';
import c5 from '../ch/a/a';
import c6 from '../ch/b/b';
import h from '../dt/a';
import c7 from '../x/a/c/a';
import c8 from '../../mainAsy/a/ca';
import c9 from '../x/a/b/a';
import c_ from '../s/a';
import __wtu_imp_a from '../bv/e';
var e;
var t = require('../../@babel/runtime/w');
var a = require('../../@babel/runtime/a');
var r = require('../../c');
var i = {
    SHARE_ORDER: 'share_order',
    SHARE_ORDER_DETAIL: 'share_order_detail',
    AFTER_SALES_DETAIL: 'after_sales_detail',
    APPLY_AFTER_SALES: 'apply_after_sales',
    BUY_MORE: 'buy_more',
    CALL_CAPTAIN: 'call_captain',
    RECEIVE: 'receive',
    REMOVE: 'remove',
    VIEW_LOCAL_LIFE_CODE: 'view_local_life_code',
    RECEIVE_LOCAL_LIFE: 'receive_local_life',
    URGE_SHIP: 'urge_ship',
    VIEW_QR_CODE: 'view_qr_code',
    VIEW_EXPRESS: 'view_express',
    SCHEDULING: 'SCHEDULING',
    APPLY_SCHEDULING: 'APPLY_SCHEDULING',
    ADD_GOODS: 'ADD_GOODS',
    CONCAT_OFFICIAL: 'concat_official',
    APPOINTMENT_TIME: 'APPOINTMENT_TIME'
};
var o =
    (a(
        a(
            a(
                a(
                    a(
                        a(
                            a(
                                a(
                                    a(
                                        a((e = {}), i.REMOVE, {
                                            title: '删除订单',
                                            sort: 0,
                                            isLast: false
                                        }),
                                        i.SHARE_ORDER_DETAIL,
                                        {
                                            title: '晒单详情',
                                            sort: 1,
                                            impr: true,
                                            log: 5307760
                                        }
                                    ),
                                    i.AFTER_SALES_DETAIL,
                                    {
                                        title: '售后详情',
                                        sort: 2
                                    }
                                ),
                                i.URGE_SHIP,
                                {
                                    title: '催发货',
                                    sort: 2
                                }
                            ),
                            i.APPLY_AFTER_SALES,
                            {
                                title: '申请退款',
                                sort: 3
                            }
                        ),
                        i.CALL_CAPTAIN,
                        {
                            title: '联系团长',
                            sort: 4
                        }
                    ),
                    i.BUY_MORE,
                    {
                        title: '再来一单',
                        sort: 4,
                        active: true
                    }
                ),
                i.SHARE_ORDER,
                {
                    title: '立即晒单',
                    specialTitle: '立即评价',
                    sort: 5,
                    impr: true,
                    active: true,
                    log: 5307759,
                    isShare: false
                }
            ),
            i.APPOINTMENT_TIME,
            {
                title: '预约时间',
                sort: 5
            }
        ),
        i.RECEIVE_LOCAL_LIFE,
        {
            title: '确认兑换',
            sort: 6,
            active: true
        }
    ),
    a(
        a(
            a(
                a(
                    a(
                        a(
                            a(
                                a(e, i.VIEW_LOCAL_LIFE_CODE, {
                                    title: '查看券码',
                                    sort: 7,
                                    active: true
                                }),
                                i.VIEW_QR_CODE,
                                {
                                    title: '查看提货码',
                                    sort: 7,
                                    impr: true,
                                    log: 9715748,
                                    active: true
                                }
                            ),
                            i.VIEW_EXPRESS,
                            {
                                title: '查看物流',
                                sort: 7,
                                active: true
                            }
                        ),
                        i.RECEIVE,
                        {
                            title: '确认收货',
                            sort: 8,
                            impr: true,
                            log: 5715259,
                            active: true
                        }
                    ),
                    i.APPLY_SCHEDULING,
                    {
                        title: '撤排',
                        sort: 11
                    }
                ),
                i.SCHEDULING,
                {
                    title: '排表',
                    sort: 10
                }
            ),
            i.ADD_GOODS,
            {
                key: i.ADD_GOODS,
                title: '追加商品',
                sort: 9
            }
        ),
        i.CONCAT_OFFICIAL,
        {
            title: '联系官方售后',
            sort: 10,
            active: true
        }
    ));
var n = {
    TITLE: 'title'
};
(0, r.p)({
    b: [r.ea, r.eg, r.cD],
    p: {
        item: [
            3,
            {},
            function (e) {
                var { latestMessage: t, gameplayOrderGroupInfo: a = {}, payStatus: i } = e || {};
                var o = {};
                if (9 === e.subActivityType || i) {
                    Object.assign(o, this.rf(e));
                } else {
                    Object.assign(o, this.rd());
                }
                Object.assign(o, this.q9(t));
                Object.assign(o, this.q3(e));
                Object.assign(o, this.ra());
                if (a.groupStatus === r.ds.ONGOING) {
                    this.loadShareImageUrl(e);
                    Object.assign(o, {
                        showGroupBuyCountDown: true
                    });
                }
                Object.assign(o, this.rh(e));
                Object.assign(o, this.updateServicePromise(e));
                Object.assign(o, this.n9());
                this.s(o);
            }
        ],
        index: Number,
        showActivity: [2, true],
        fromMyOrderList: [2, false],
        tracking: [3, {}],
        needAutoSendCard: [2, false],
        toReceiveView: [2, false],
        selected: [2, false],
        ignoreEmoji: [2, false],
        lazyRender: [2, false]
    },
    d: {
        SUB_ACTIVITY_TYPE: r.S,
        FORWARD_SOURCE: n,
        DISPLAY_TYPE: r.bG,
        DEFAULT_GOODS_IMG: (0, r.ed)(),
        AFTER_SALES_STATUS: {
            RETURN_GOODS_WAITING: 6
        },
        SHIPPING_STATUS: r.d9,
        BTN_TYPE: i,
        showGroupBuyCountDown: false,
        GROUP_BUY_ORDER_STATUS: r.ds,
        dataShareInfo: null,
        ORDER_STATUS: r.U,
        captainInfoStyle: {
            titleMaxWidth: '',
            nameMaxWidth: '',
            titleMaxLeft: '',
            nameMaxLeft: ''
        },
        afterSaleDesc: '',
        giftOrder: null,
        subOrderList: [],
        ORDER_COMMENTS_STATUS: r.eh,
        isToPay: false,
        showShareOrderTimeTip: false,
        localLifeCouponDialog: {
            show: false,
            couponInfo: {},
            goodsInfo: {}
        },
        impred: false,
        hidePostRewardTip: false,
        postRewardAmountYuan: '',
        showMoreBtnList: false,
        isClosed: false,
        callHintVisible: false,
        noteMessage: '',
        showQrCode: false,
        qrCodeData: {
            url: ''
        },
        isShowLocalLifeCouponAppointmentPopup: false,
        ELEMENTS_INFO_TYPE: r.d4
    },
    lifetimes: {
        attached: (0, r._)(function () {
            var that = this;
            that.q6 = (0, r.bX)(that.q6, 500);
            that.ri = (0, r.bM)(that.ri);
            var { index: t } = that;
            return (0, r.D)(function () {
                if (0 === t) {
                    return (0, r.f)(that._a4(), function (t) {
                        t ||
                            that.s({
                                callHintVisible: true
                            });
                    });
                }
            });
        })
    },
    showLocalLifeCouponDialogLock: false,
    m: {
        doNothing() {},
        nR() {
            var { tracking: e, item: t, index: a } = this;
            var i = (0, r.k)(e, 'orderCardEle');
            if (i) {
                this.$impr({
                    page_el_sn: i,
                    extParams: {
                        pay_status: t.payStatus,
                        index: a
                    }
                });
            }
            this.s({
                impred: true
            });
        },
        handleCloseCallHint() {
            if (this.callHintVisible) {
                this._a5();
                this.s({
                    callHintVisible: false
                });
            }
        },
        q3(e) {
            var [t, a, i, o] = [654, 164, 370, 28];
            var n = (0, r.ei)(e.activityTitle, o) + 20;
            if (e.subActivityType) {
                n += 64;
            }
            if (n > i) {
                n = i;
            }
            var s = t - a - n;
            return {
                captainInfoStyle: {
                    titleMaxWidth: 'max-width: ' + n + 'rpx;',
                    titleMaxLeft: 'left: ' + (n - 16) + 'rpx',
                    nameMaxWidth: 'max-width: ' + s + 'rpx;',
                    nameMaxLeft: 'left: ' + (s - 16) + 'rpx'
                }
            };
        },
        loadShareImageUrl: (0, r._)(function (e) {
            var a;
            var i;
            var o;
            var that = this;
            var s = (0, r.k)(e, 'subOrderList[0].goodsId');
            var l = (0, r.c7)();
            that.s({
                dataShareInfo: {
                    imageUrl: r.et,
                    title: r.eu,
                    path: r.L.activity,
                    params: t(
                        t({}, that.k()),
                        {},
                        {
                            collection_activity_no: e.activityNo,
                            order_group_sn: null === (a = e.gameplayOrderGroupInfo) || void 0 === a ? void 0 : a.orderGroupSn,
                            goods_id: s,
                            group_avatar: l.avatar
                        }
                    )
                }
            });
            return (0, r.G)(
                (0, r.o)(
                    function () {
                        return (0, r.f)(
                            that.$generalShareTicket({
                                data: {
                                    shareScene: 27,
                                    collectionActivityNo: e.activityNo,
                                    goodsId: s,
                                    order_group_sn: null === (i = e.gameplayOrderGroupInfo) || void 0 === i ? void 0 : i.orderGroupSn
                                }
                            }),
                            function (a) {
                                var { result: i } = a || {};
                                that.s({
                                    dataShareInfo: {
                                        imageUrl: null == i ? void 0 : i.imageUrl,
                                        title: null == i ? void 0 : i.shareText,
                                        path: r.L.activity,
                                        params: t(
                                            t({}, that.k()),
                                            {},
                                            {
                                                collection_activity_no: e.activityNo,
                                                order_group_sn: null === (o = e.gameplayOrderGroupInfo) || void 0 === o ? void 0 : o.orderGroupSn,
                                                goods_id: s,
                                                group_avatar: l.avatar
                                            }
                                        )
                                    }
                                });
                            }
                        );
                    },
                    function (e) {
                        that.$error({
                            msg: 'loadShareImageUrl fail',
                            e: e
                        });
                    }
                )
            );
        }),
        od() {
            var { item: e, noteMessage: t } = this;
            var a = e.parentOrderSn;
            e.logisticsList && e.logisticsList.length > 0 ? this._aY(a, e.activityNo) : t && this._aZ(a);
        },
        q4() {
            var { ownerUserNo: e } = this.item;
            this.$click({
                page_el_sn: 9515299
            });
            (0, r.O)({
                url: r.L.captain,
                params: {
                    user_no: e
                }
            });
        },
        qN(e) {
            var { isToPay: t, tracking: a } = this;
            var { parentOrderSn: i, ownerUserNo: o, displayType: s, subActivityType: l } = this.item;
            var { source: d = '' } = (0, r.g)(e);
            if (null == a ? void 0 : a.orderAreaEle) {
                this.$click({
                    page_el_sn: a.orderAreaEle
                });
            }
            if (o) {
                (0, r.cr)(o);
            }
            if (t && 9 !== l) this.q5();
            else if ((0, r.ej)(s) && d === n.TITLE) {
                if (!o) {
                    return;
                }
                (0, r.T)({
                    pageName: 'ktt_point_mall',
                    params: {
                        owner_user_no: o
                    }
                });
            } else {
                if (this.$addNextShowCallback) {
                    this.$addNextShowCallback(() => {
                        this.t('update', {
                            parentOrderSn: i
                        });
                    });
                }
                (0, r.O)({
                    url: r.L.orderDetail,
                    params: {
                        order_sn: i
                    }
                });
            }
        },
        q5(e) {
            if (void 0 === e) {
                e = {};
            }
            var { isClosed: a, index: i } = this;
            var { parentOrderSn: o } = this.item;
            a ||
                (this.$addNextShowCallback &&
                    this.$addNextShowCallback(() => {
                        (function (e) {
                            if (void 0 === e) {
                                e = {};
                            }
                            return (0, r.b)(
                                t(
                                    t(
                                        {
                                            url: '/api/ktt_order/customer/unpaid/order_detail'
                                        },
                                        e
                                    ),
                                    {},
                                    {
                                        $c: true,
                                        $s: true,
                                        noDataLog: true
                                    }
                                )
                            );
                        })({
                            data: {
                                parentOrderSn: o
                            },
                            noErrorToast: true
                        }).catch(() => {
                            this.t('remove', {
                                index: i
                            });
                        });
                    }),
                (0, r.O)({
                    url: r.L.toPayOrderDetail,
                    params: t(
                        {
                            order_sn: o
                        },
                        e
                    )
                }));
        },
        q6() {
            var { activityNo: e, displayType: t } = this.item;
            return (0, r.ek)(e, {
                displayType: t
            })
                .then((e) => {
                    (0, r.bK)(e, {
                        displayType: t
                    });
                })
                .catch(r.e);
        },
        showRemarkDialog: (0, r._)(function () {
            var that = this;
            return (0, r.f)(
                that.checkShowProfileDialog({
                    profileScene: 'order-remark'
                }),
                function (t) {
                    if (0 !== t) {
                        var { index: a, item: i } = that;
                        i.shippingStatus !== r.d9.SEND && i.shippingStatus !== r.d9.PART_SEND
                            ? that.t('remark', {
                                  index: a,
                                  item: i
                              })
                            : (0, r.h)({
                                  icon: 'none',
                                  title: '发货后无法修改备注，请联系团长解决'
                              });
                    }
                }
            );
        }),
        q7: (0, r._)(function () {
            var that = this;
            return (0, r.f)(
                that.checkShowProfileDialog({
                    profileScene: 'order-refund'
                }),
                function (t) {
                    if (0 !== t) {
                        var { tracking: a } = that;
                        if (a && a.submitRefundBtn) {
                            that.$click({
                                page_el_sn: a.submitRefundBtn
                            });
                        }
                        that.toRefund();
                    }
                }
            );
        }),
        toRefund: (0, r._)(function () {
            var that = this;
            var { item: t } = that;
            return (0, r.f)(that.a6(t), function (a) {
                if (a) {
                    that.$addNextShowCallback(() => {
                        that.t('update', {
                            parentOrderSn: t.parentOrderSn
                        });
                    });
                }
            });
        }),
        showAfterSalesDetail() {
            var { item: e } = this;
            this.$addNextShowCallback(() => {
                this.t('update', {
                    parentOrderSn: e.parentOrderSn
                });
            });
            (0, r.O)({
                url: r.L.orderAfterSales,
                params: {
                    order_sn: e.parentOrderSn
                }
            });
        },
        q8: (0, r._)(function () {
            var that = this;
            return (0, r.f)(
                that.checkShowProfileDialog({
                    profileScene: 'order-CallOwner'
                }),
                function (t) {
                    if (0 !== t) {
                        var { tracking: a } = that;
                        if (a && a.callOwnerBtn) {
                            that.$click({
                                page_el_sn: a.callOwnerBtn
                            });
                        }
                        that.handleCloseCallHint();
                        var { item: r, needAutoSendCard: i } = that;
                        that.goChatToB(r, i);
                    }
                }
            );
        }),
        call(e) {
            var { phone: t } = (0, r.g)(e);
            if (t) {
                uni.makePhoneCall({
                    phoneNumber: t
                });
            }
        },
        oe(e) {
            var { attachmentList: t = [] } = (0, r.g)(e);
            if (t.length > 0) {
                uni.previewImage({
                    current: t[0],
                    urls: t
                });
            }
        },
        q9(e) {
            var t = this._aX(e);
            return t
                ? {
                      noteMessage: t
                  }
                : {};
        },
        handleCountDownEnd() {
            setTimeout(() => {
                this.q_();
            }, 2000);
        },
        groupBuyShare() {
            var { tracking: e } = this;
            if (e && e.groupBuyShareBtn) {
                this.$click({
                    page_el_sn: e.groupBuyShareBtn
                });
            }
        },
        q_: (0, r._)(function () {
            var that = this;
            var { item: a } = that;
            var { gameplayOrderGroupInfo: i = {} } = a;
            return (0, r.f)(
                (function (e) {
                    if (void 0 === e) {
                        e = {};
                    }
                    return (0, r.b)(
                        t(
                            t(
                                {
                                    url: '/api/ktt_gameplay/order/group/detail/query'
                                },
                                e
                            ),
                            {},
                            {
                                $s: true,
                                $e: true,
                                $c: true
                            }
                        )
                    );
                })({
                    data: {
                        orderGroupSn: i.orderGroupSn || ''
                    }
                }).catch(() => {
                    that.s({
                        showGroupBuyCountDown: false
                    });
                }),
                function (t) {
                    if (null == t ? void 0 : t.result) {
                        var { orderGroupInfo: a = {} } = t.result;
                        var { groupStatus: r, remainGroupNum: o = 0, expireTime: n, joinGroupUsers: s = [] } = a;
                        Object.assign(i, {
                            joinGroupUsers: s,
                            groupStatus: r,
                            remainGroupNum: o,
                            expireTime: n
                        });
                        that.s({
                            'item.gameplayOrderGroupInfo': i
                        });
                    }
                }
            );
        }),
        ra() {
            var { item: e = {} } = this;
            return {
                afterSaleDesc: (0, r.el)(e)
            };
        },
        n6() {
            var { hasGift: e, giftOrderMap: a = {}, subOrderList: i } = this.item;
            var o = e
                ? Object.values(a).map((e) =>
                      t(
                          t({}, e),
                          {},
                          {
                              isGift: true
                          }
                      )
                  )
                : [];
            return {
                subOrderList:
                    null == i
                        ? void 0
                        : i.concat(o).map((e) =>
                              t(
                                  t({}, e),
                                  {},
                                  {
                                      goodsName: (0, r.da)(e.goodsName, this.ignoreEmoji),
                                      goodsSpecification: (0, r.da)(e.goodsSpecification, this.ignoreEmoji)
                                  }
                              )
                          )
            };
        },
        forwardShareOrder: (0, r._)(function (e) {
            var that = this;
            if (void 0 === e) {
                e = {
                    publish_share_channel: r.em.SHARE
                };
            }
            return (0, r.f)(
                that.checkShowProfileDialog({
                    profileScene: 'order-CallOwner'
                }),
                function (a) {
                    if (0 !== a) {
                        var { item: r } = that;
                        that.t('onPublishShareOrder', {
                            item: r,
                            params: e
                        });
                    }
                }
            );
        }),
        handleTapShareOrder(e) {
            if (void 0 === e) {
                e = {
                    publish_share_channel: r.em.SHARE
                };
            }
            var { tracking: t } = this;
            if (t.publishShareOrderBtn) {
                this.$click({
                    page_el_sn: t.publishShareOrderBtn
                });
            }
            this.forwardShareOrder(e);
        },
        rb() {
            var { item: e } = this;
            (0, r.O)({
                url: r.L.postOrder,
                params: {
                    show_type: r.a3.SINGLE,
                    order_sn: e.parentOrderSn
                }
            });
            var { tracking: t } = this;
            if (t.shareOrderDetailBtn) {
                this.$click({
                    page_el_sn: t.shareOrderDetailBtn
                });
            }
        },
        autoCloseOrder() {
            this.s({
                isClosed: true
            });
        },
        handleSelectReason(e) {
            var { reason: t } = (0, r.g)(e);
            this.handleCloseOrder(t);
            this.aV();
        },
        rc() {
            var { tracking: e } = this;
            if (e && e.closeOrderBtn) {
                this.$click({
                    page_el_sn: e.closeOrderBtn
                });
            }
            this.aU();
        },
        handleCloseOrder: (0, r._)(function (e) {
            var that = this;
            var { parentOrderSn: a } = that.item;
            return (0, r.f)(that._aW(a), function (a) {
                if (a) {
                    var { tracking: r } = that;
                    var i = {
                        reason_type: e.id || 0,
                        reason_desc: e.desc || ''
                    };
                    if (r && r.closeOrderReason) {
                        that.$click({
                            page_el_sn: r.closeOrderReason,
                            extParams: i
                        });
                    }
                    that.autoCloseOrder();
                }
            });
        }),
        handlePay() {
            var { tracking: e } = this;
            if (e && e.goPayBtn) {
                this.$click({
                    page_el_sn: e.goPayBtn
                });
            }
            this.q5({
                pull_up_pay: 1
            });
        },
        rd: () => ({
            isToPay: true
        }),
        re() {
            var { tracking: e } = this;
            if (e && e.closeOrderBtn) {
                this.$impr({
                    page_el_sn: e.closeOrderBtn
                });
            }
        },
        rf(e) {
            var { toReceiveView: a, tracking: n } = this;
            var {
                cancelStatus: s,
                commentsStatus: l,
                afterSalesStatus: d,
                hasCommentsReward: c,
                shippingStatus: h,
                subActivityType: u,
                expressType: p,
                aggregateStatus: _,
                selfPickSiteNo: E,
                availableActionList: S,
                activityStatus: v,
                kttOrderAvailableActionList: O,
                isFullRefund: m
            } = e;
            var f = {};
            var L = [];
            var g = [0, 4, 8, 9].includes(d);
            var A = e.subActivityType === r.S.LOCAL_LIFE && e.shippingStatus === r.d9.RECEIVED;
            if (O && O.includes(100)) {
                f[i.CONCAT_OFFICIAL] = true;
            }
            if ((0, r.en)(e)) {
                f[i.APPOINTMENT_TIME] = true;
            }
            if (e.canUrgeShipping) {
                f[i.URGE_SHIP] = true;
            }
            p !== r.bE.mention || !E || (_ !== r.U.PAY && _ !== r.U.PART_PICK) || (f[i.VIEW_QR_CODE] = true);
            if (_ === r.U.SHIP && p !== r.bE.noLogistics && p !== r.bE.mention) {
                f[i.VIEW_EXPRESS] = true;
            }
            if (a) {
                if ((0, r.eo)(e, true)) {
                    f[i.RECEIVE] = true;
                }
                if (g && !A) {
                    f[i.APPLY_AFTER_SALES] = true;
                }
                g || (f[i.AFTER_SALES_DETAIL] = true);
            } else {
                l === r.eh.ABLE && h === r.d9.RECEIVED ? (f[i.SHARE_ORDER] = true) : l === r.eh.ALREADY && (f[i.SHARE_ORDER_DETAIL] = true);
                if (g && !A) {
                    f[i.APPLY_AFTER_SALES] = true;
                }
                g || (f[i.AFTER_SALES_DETAIL] = true);
                f[i.BUY_MORE] = true;
                if ((0, r.eo)(e)) {
                    f[i.RECEIVE] = true;
                }
                if (u === r.S.LOCAL_LIFE && h === r.d9.SEND && s === r.ep.PRESERVED) {
                    var C = (0, r.k)(e, 'subOrderList[0].voucherList[0]');
                    var { isKttCode: I } = (0, r.eq)(C, e);
                    f[i.VIEW_LOCAL_LIFE_CODE] = true;
                    if (I) {
                        f[i.RECEIVE_LOCAL_LIFE] = true;
                    }
                }
                if (s === r.ep.CANCELLED || h === r.d9.RECEIVED || m) {
                    L.push(
                        t(
                            {
                                key: i.REMOVE
                            },
                            o[i.REMOVE]
                        )
                    );
                }
            }
            if (u === r.S.ACG_GOODS) {
                f[i.APPLY_AFTER_SALES] = false;
                f[i.SCHEDULING] = true;
                f[i.SHARE_ORDER] = false;
                if (S && S.includes(11)) {
                    f[i.APPLY_SCHEDULING] = true;
                }
                if (_ === r.U.TO_PAY && v === r.er.OPENING) {
                    f[i.ADD_GOODS] = true;
                }
            }
            var R = Object.keys(f)
                .filter((e) => f[e])
                .map((e) => {
                    var a = t({}, o[e]);
                    if (e === i.RECEIVE && a.impr) {
                        a.log = (null == n ? void 0 : n.confirmReceiveBtn) || a.log;
                    }
                    return (e !== i.RECEIVE && e !== i.SHARE_ORDER) || l !== r.eh.ABLE || !c
                        ? t(
                              {
                                  key: e
                              },
                              a
                          )
                        : t(
                              t(
                                  {
                                      key: e
                                  },
                                  a
                              ),
                              {},
                              {
                                  isShare: true
                              }
                          );
                })
                .sort((e, t) => e.sort - t.sort);
            if (R.length > 3) {
                L = L.concat(R.slice(0, R.length - 3)).sort((e, t) => t.sort - e.sort);
                R = R.slice(-3);
            }
            if (R.length > 0) {
                R[R.length - 1].isLast = true;
            }
            return {
                btnList: R,
                moreBtnList: L
            };
        },
        rg() {
            var e;
            var { item: t, tracking: a } = this;
            if (a && a.buyOneMoreOrder) {
                this.$click({
                    page_el_sn: a.buyOneMoreOrder,
                    extParams: {
                        goods_list: null === (e = t.subOrderList) || void 0 === e ? void 0 : e.map((e) => e.goodsId)
                    }
                });
            }
            this._a1({
                order: t,
                ocScene: '34'
            });
        },
        handleReceiveGoods: (0, r._)(function () {
            var e;
            var t;
            var that = this;
            var { tracking: i, toReceiveView: o, item: n, index: s } = that;
            that.s({
                showOrderReceiveModal: true
            });
            return (0,
            r.f)(null === (t = null === (e = that.zpSelectComponent('#orderReceiveModal-' + n.parentOrderSn)) || void 0 === e ? void 0 : e.showReceiveModal) || void 0 === t ? void 0 : t.call(e, [n]), function (e) {
                that.s({
                    showOrderReceiveModal: false
                });
                if (null == e ? void 0 : e.confirm) {
                    var { commentsStatus: t } = n;
                    var l = t === r.eh.ABLE && !o;
                    if (i && i.confirmReceiveBtn) {
                        that.$click({
                            page_el_sn: i.confirmReceiveBtn,
                            can_share_order: l ? 1 : 0
                        });
                    }
                    return (0, r.f)(that._a2(n.parentOrderSn, o ? r.ev.TO_RECEIVE_LIST : r.ev.DEFAULT), function (e) {
                        if (e) {
                            l
                                ? (that.$showToast({
                                      title: '已确认收货，正在前往晒单...'
                                  }),
                                  setTimeout(() => {
                                      that.forwardShareOrder({
                                          publish_share_channel: r.em.RECEIVE
                                      });
                                  }, 800))
                                : that.$showToast({
                                      title: '收货成功'
                                  });
                            setTimeout(() => {
                                o
                                    ? that.t('remove', {
                                          index: s
                                      })
                                    : that.t('update', {
                                          parentOrderSn: n.parentOrderSn
                                      });
                            }, 500);
                        }
                    });
                }
            });
        }),
        updateItem() {
            var { item: e } = this;
            this.t('update', {
                parentOrderSn: e.parentOrderSn
            });
        },
        handleRemoveOrder: (0, r._)(function () {
            var that = this;
            var { item: t, index: a } = that;
            var { isFullRefund: i, latestRefundTime: o = 0, cancelStatus: n, shippingStatus: s } = t || {};
            var l = (0, r.am)() - o > 2592000000;
            if (n === r.ep.CANCELLED || s === r.d9.RECEIVED || !i || l) {
                return (0, r.f)(
                    that.$showModal({
                        title: '确定删除订单？',
                        content: '确认后删除订单，我购买的订单不再展示',
                        confirmText: '确定',
                        cancelText: '取消',
                        isInPage: true
                    }),
                    function (i) {
                        if (i.confirm) {
                            var { tracking: o } = that;
                            if (o && o.removeOrderBtn) {
                                that.$click({
                                    page_el_sn: o.removeOrderBtn
                                });
                            }
                            return (0, r.f)(that._a3(t.parentOrderSn), function (t) {
                                if (t) {
                                    that.$showToast({
                                        title: '删除成功'
                                    });
                                    that.t('remove', {
                                        index: a
                                    });
                                }
                            });
                        }
                    }
                );
            }
            that.$showModal({
                content: '该订单未取消，需等到退款30天后可操作删除',
                confirmText: '知道了',
                showCancel: false,
                isInPage: true
            });
        }),
        hideMoreBtn() {
            this.s({
                showMoreBtnList: false
            });
        },
        showMoreBtn() {
            this.showMoreBtnList ||
                this.s({
                    showMoreBtnList: true
                });
        },
        onLocalLifeCouponAppointmentClose() {
            this.s({
                isShowLocalLifeCouponAppointmentPopup: false
            });
        },
        handleBtnClick(e) {
            var { btn: t } = (0, r.g)(e);
            if (t) {
                switch (t.key) {
                    case i.SHARE_ORDER:
                        this.handleTapShareOrder();
                        break;
                    case i.SHARE_ORDER_DETAIL:
                        this.rb();
                        break;
                    case i.AFTER_SALES_DETAIL:
                        this.showAfterSalesDetail();
                        break;
                    case i.APPLY_AFTER_SALES:
                        this.q7();
                        break;
                    case i.CALL_CAPTAIN:
                        this.q8();
                        break;
                    case i.BUY_MORE:
                        this.rg();
                        break;
                    case i.RECEIVE:
                        this.handleReceiveGoods();
                        break;
                    case i.REMOVE:
                        this.handleRemoveOrder();
                        break;
                    case i.VIEW_LOCAL_LIFE_CODE:
                        this.ri();
                        break;
                    case i.RECEIVE_LOCAL_LIFE:
                        this.handleConfirmLocalLifeCode();
                        break;
                    case i.URGE_SHIP:
                        this.rm();
                        break;
                    case i.VIEW_QR_CODE:
                        this.generateQrCode();
                        break;
                    case i.VIEW_EXPRESS:
                        this.el();
                        break;
                    case i.APPLY_SCHEDULING:
                        this.a_();
                        break;
                    case i.SCHEDULING:
                        this.rn();
                        break;
                    case i.ADD_GOODS:
                        var { parentOrderSn: a, activityNo: o } = this.item;
                        this.a7({
                            orderSn: a,
                            activityNo: o
                        }).then(() => {
                            this.t('update', {
                                parentOrderSn: a
                            });
                        });
                        break;
                    case i.CONCAT_OFFICIAL:
                        (0, r.es)();
                        break;
                    case i.APPOINTMENT_TIME:
                        this.s({
                            isShowLocalLifeCouponAppointmentPopup: true
                        });
                }
            }
        },
        rh(e) {
            var { commentsRewardAmount: t = 0 } = e;
            return {
                postRewardAmountYuan: t > 0 ? r.N.price(t, 100) : ''
            };
        },
        handlePostRewardTipImpr() {
            var { parentOrderSn: e } = this.item;
            this.$impr({
                page_el_sn: 8594223,
                extParams: {
                    order_sn: e
                }
            });
        },
        closePostRewardTip() {
            var { parentOrderSn: e } = this.item;
            this.$click({
                page_el_sn: 8594223,
                extParams: {
                    order_sn: e
                }
            });
            this.s({
                hidePostRewardTip: true
            });
        },
        toggleSelect() {
            var { parentOrderSn: e } = this.item;
            this.t('toggleSelect', {
                parentOrderSn: e
            });
        },
        updateServicePromise(e) {
            var t = '';
            var { shippingStatus: a, expressType: i, servicePromise: { promiseTagList: o = [] } = {} } = e;
            if (!a && i === r.bE.express) {
                var n = o.find((e) => e.key === r.di.DELIVERY_TIME);
                if (n) {
                    t = n.deadLine > Date.now() + 259200000 ? '此订单预计在' + r.N.formatTime(n.deadLine, 'YYYY/MM/dd hh:mm') + '前发货' : '';
                }
            }
            return {
                promiseDeadLine: t
            };
        },
        n9() {
            return this.n6();
        },
        handleConfirmLocalLifeCode: (0, r._)(function () {
            var that = this;
            var { parentOrderSn: t } = that.item;
            return (0, r.f)(
                that.$showModal({
                    id: 'confirmLocallifeModal',
                    cancelText: '取消',
                    confirmText: '确认兑换',
                    title: '确认兑换卡券吗?'
                }),
                function (a) {
                    if (null == a ? void 0 : a.confirm) {
                        that.$baseRequest({
                            url: '/api/ktt_order/customer/verification/verify_voucher_of_order',
                            $c: true,
                            data: {
                                parent_order_sn: t
                            }
                        })
                            .then(() => {
                                that.$showToast({
                                    title: '兑换成功'
                                });
                                that.t('update', {
                                    parentOrderSn: t
                                });
                            })
                            .catch(r.e);
                    }
                }
            );
        }),
        ri: (0, r._)(function () {
            var e;
            var a;
            var i;
            var o;
            var n;
            var s;
            var that = this;
            var { item: d } = that;
            if (null == d ? void 0 : d.parentOrderSn) {
                that.$showLoading({
                    mask: true
                });
                return (0, r.f)(r.ey.call(that, d.parentOrderSn, d), function (c) {
                    if (c) {
                        return (0, r.f)(r.ew.call(that, c, null == d ? void 0 : d.parentOrderSn), function (h) {
                            that.$hideLoading();
                            if (c.couponStatus !== r.ex.TO_BE_USED || (null == c ? void 0 : c.couponCode) || h) {
                                that.s({
                                    localLifeCouponDialog: {
                                        show: true,
                                        couponInfo: t(
                                            t({}, c),
                                            {},
                                            {
                                                qrCode: h
                                            }
                                        ),
                                        goodsInfo: {
                                            img:
                                                (null === (a = null === (e = null == d ? void 0 : d.subOrderList) || void 0 === e ? void 0 : e[0]) || void 0 === a
                                                    ? void 0
                                                    : a.thumbUrl) || (0, r.ed)(),
                                            goodsName:
                                                (null === (o = null === (i = null == d ? void 0 : d.subOrderList) || void 0 === i ? void 0 : i[0]) || void 0 === o
                                                    ? void 0
                                                    : o.goodsName) || '',
                                            priceYuan:
                                                (null === (s = null === (n = null == d ? void 0 : d.subOrderList) || void 0 === n ? void 0 : n[0]) || void 0 === s
                                                    ? void 0
                                                    : s.goodsAmountStr) || ''
                                        }
                                    }
                                });
                                if (that.showLocalLifeCouponDialogLock) {
                                    return;
                                }
                                that.showLocalLifeCouponDialogLock = true;
                                that.checkAndRetry(r.al.localLifeCouponDialog, {
                                    wxIf: 'localLifeCouponDialog.show',
                                    showLoading: true,
                                    fail: () => {
                                        that.showLocalLifeCouponDialogLock = false;
                                    },
                                    success: () => {
                                        that.showLocalLifeCouponDialogLock = false;
                                    },
                                    showError: true
                                });
                            }
                        });
                    }
                    that.$hideLoading();
                });
            }
        }),
        rj() {
            var e;
            if (null === (e = this.localLifeCouponDialog) || void 0 === e ? void 0 : e.show) {
                this.ri();
            }
        },
        rk() {
            var e;
            if (null === (e = this.localLifeCouponDialog) || void 0 === e ? void 0 : e.show) {
                this.s({
                    'localLifeCouponDialog.couponInfo.shijuanbaoInfo.showCountDown': false
                });
            }
        },
        rl() {
            this.s({
                localLifeCouponDialog: {
                    show: false,
                    couponInfo: {},
                    goodsInfo: {}
                }
            });
        },
        rm() {
            var { item: e, needAutoSendCard: a } = this;
            var { confirmAt: i } = e;
            var o = (0, r.am)();
            var n = 0;
            if (i && o) {
                n = Math.ceil((o - i) / 86400000);
            }
            this.goChatToB(
                t(
                    t({}, e),
                    {},
                    {
                        initInputMsg: n ? '我已经跟团成功' + n + '天，能尽快帮我发货吗' : ''
                    }
                ),
                a
            );
        },
        generateQrCode: (0, r._)(function () {
            var that = this;
            var { item: t } = that;
            var a = '';
            that.$click({
                page_el_sn: 9715748
            });
            return (0, r.f)(
                that
                    .$generalShareTicket(
                        {
                            data: {
                                shareType: r.ef.TIMELINE,
                                shareScene: 16,
                                parentOrderSn: t.parentOrderSn,
                                siteNo: t.selfPickSiteNo
                            }
                        },
                        false
                    )
                    .catch(r.e),
                function (t) {
                    if (t && t.result) {
                        a = t.result.imageUrl;
                        that.s(
                            {
                                qrCodeData: {
                                    url: a
                                }
                            },
                            () => {
                                that.s({
                                    showQrCode: true
                                });
                            }
                        );
                    }
                    a ||
                        that.$showToast({
                            title: '核销码获取失败，请重试'
                        });
                }
            );
        }),
        saveQrCode() {
            var { qrCodeData: e } = this;
            var t = (0, r.dJ)(null == e ? void 0 : e.url);
            (0, r.Q)(t)
                .then(() => {
                    this.s({
                        showQrCode: false
                    });
                })
                .catch(r.e);
        },
        el() {
            var { item: e } = this;
            (0, r.O)({
                url: r.L.orderExpressDetail,
                params: {
                    order_sn: e.parentOrderSn,
                    collection_activity_no: e.activityNo
                }
            });
        },
        handleAcgNickname() {
            var { index: e, item: t } = this;
            this.t('handleAcgNickname', {
                index: e,
                item: t
            });
        },
        rn() {
            var { item: e } = this;
            var { activityNo: t } = e;
            (0, r.O)({
                url: r.L.acgActivitySchedule,
                params: {
                    collection_activity_no: t
                }
            });
        }
    }
});
</script>
<style>
@import '@/e/cu/b.css';
</style>
