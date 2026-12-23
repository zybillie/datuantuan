<template>
    <view>
        <template name="gift-order">
            <v class="fub">
                <v :class="'fud ' + (giftOrder.crudeStatus === GIFT_ORDER_STATUS.FAIL ? 'fuc' : '')" v-if="giftOrder.thumbUrl">
                    <j>
                        <a mode="aspectFill" :src="giftOrder.thumbUrl" vClass="fue"></a>
                    </j>
                </v>
                <v :class="'fuf ' + (giftOrder.crudeStatus === GIFT_ORDER_STATUS.FAIL ? 'fuc' : '')">
                    <v class="fug">
                        <text class="fuh">赠品</text>
                        {{ giftOrder.goodsName }}
                    </v>
                    <v class="fui">共{{ giftOrderMap[subOrder.subOrderSn].goodsNumber }}件</v>
                </v>
                <v class="fuj">
                    <text v-if="giftOrder.crudeStatus === GIFT_ORDER_STATUS.FAIL">赠品发放失败</text>
                </v>
            </v>
        </template>
        <r style="display: contents">
            <el usePlace :hiddenBorder="!orderInfoLoadError && (orderInfo.hasPreparingGift || promiseDeadLine)" :title="!orderInfoLoadError ? '' : '订单详情'">
                <vk isInHeader :orderStatus="orderInfo.aggregateStatus" v-if="!orderInfoLoadError"></vk>
            </el>
            <v class="tt" v-if="orderInfoLoadError">
                <e @onImpr="handleLoadErrorImpr">
                    <bw :hintText="errorInfo.hintText" :type="errorInfo.type">
                        <v @tap.native.stop.prevent="handleManualTryAgain" class="aqf" v-if="errorInfo.showReload">刷新</v>
                    </bw>
                </e>
            </v>
            <v @touchend.native="$onPageViewTouchEnd" v-else>
                <block v-if="orderInfo.hasPreparingGift || promiseDeadLine">
                    <v class="g6i" :style="'top: ' + kttHeader.navbarHeight + 'px'">
                        <vk
                            :preTips="!orderInfo.hasPreparingGift && promiseDeadLine && orderInfo.isPreSell ? '预售' : ''"
                            :statusTips="orderInfo.hasPreparingGift ? '赠品发放中，请稍后查看' : promiseDeadLine ? promiseDeadLine : ''"
                        ></vk>
                        <v class="g6r"></v>
                    </v>
                    <v class="g6j">
                        <vk
                            :preTips="!orderInfo.hasPreparingGift && promiseDeadLine && orderInfo.isPreSell ? '预售' : ''"
                            :statusTips="orderInfo.hasPreparingGift ? '赠品发放中，请稍后查看' : promiseDeadLine ? promiseDeadLine : ''"
                        ></vk>
                    </v>
                </block>
                <v class="be0" v-if="orderInfo.ownerUserNo">
                    <cs
                        @clickSubscribeButton="clickSubscribeButton($event, { tagId: 'publicNumberGuide' })"
                        @hiddenNewSubscribeGuide="hiddenNewSubscribeGuide($event, { tagId: 'publicNumberGuide' })"
                        @onCompleteSbuscribe="onCompleteSbuscribe($event, { tagId: 'publicNumberGuide' })"
                        @subscribeSuccess="subscribeSuccess($event, { tagId: 'publicNumberGuide' })"
                        id="publicNumberGuide"
                        :orderSn="orderSn"
                        :publicNumber="ACTION_PROP.ORDER_DETAIL_NORMAL_SUBSCRIBE"
                        :refresh="orderInfo.ownerUserNo"
                        :subscribeScene="ACTION_PROP.ORDER_DETAIL_NORMAL_SUBSCRIBE"
                        :userNo="orderInfo.ownerUserNo"
                    ></cs>
                </v>
                <block v-if="orderInfo.subActivityType === SUB_ACTIVITY_TYPE.LOCAL_LIFE">
                    <vo :orderInfo="orderInfo"></vo>
                    <v class="bf4"></v>
                </block>
                <e useNew @onImpr="handleAssistOrderImpr" v-if="assistOrderFreeContent.hasEntrance">
                    <v @tap.native="onAssistOrderFree" class="g6k">
                        <a src="wx/c5c8" vClass="g6l" v-if="assistOrderFreeContent.receivedReward"></a>
                        <v class="g6m" v-else-if="assistOrderFreeContent.activityEnd">
                            <a src="wx/c06a" vClass="g6n"></a>
                            <v class="g6o">领免单活动已结束</v>
                            <v class="g6p">查看详情</v>
                            <a src="/static/packageToC/pages/orderDetail/wx/ad3f.png" vClass="g6q"></a>
                        </v>
                        <a src="wx/fc45" vClass="g6l" v-else-if="assistOrderFreeContent.hasAssistOnGoing"></a>
                        <a src="wx/fa8f" vClass="g6l" v-else></a>
                    </v>
                    <v class="bf4"></v>
                </e>
                <v class="g6u" v-if="orderInfo && orderInfo.subActivityType === 9">
                    <v class="g6w">
                        <v class="left">
                            <text class="g6x">付款凭证</text>
                            <a @tap.native="clickPaymentTipsBtn" src="wx/a475" vClass="azm"></a>
                        </v>
                        <v
                            @tap.native="setDataBooleanChange($event, { path: 'showCertificatePanel' })"
                            class="right"
                            data-path="showCertificatePanel"
                            v-if="
                                orderInfo.aggregateStatus === ORDER_STATUS.TO_PAY &&
                                acgPaymentImageList &&
                                acgPaymentImageList.length &&
                                orderInfo.acgPaymentDetailList &&
                                orderInfo.acgPaymentDetailList.length
                            "
                        >
                            <v class="g6y g6z" v-if="orderInfo.frontBillStatus === FrontBillStatus.needCertificate">凭证异常</v>
                            <v class="g6y g6z" v-else-if="orderInfo.frontBillStatus === FrontBillStatus.notMatch">对账异常</v>
                            <v class="g6y" v-else-if="orderInfo.frontBillStatus === FrontBillStatus.needBill">凭证已识别</v>
                            <v class="g6y" v-else-if="orderInfo.frontBillStatus === FrontBillStatus.match">对账成功</v>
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
                <v class="bf4" v-if="orderInfo && orderInfo.subActivityType === 9"></v>
                <r6
                    @handleAcgNickname="handleAcgNicknameDialog"
                    @handleModifyAddress="handleModifyAddress"
                    @handleShowVirtualPhone="handleShowVirtualPhone"
                    @onShowModifyAddress="changeModifyOrderAddressPanel"
                    @remark="showRemarkDialog"
                    @scanCode="showCustomerCode"
                    :customModifyAddress="orderInfo.customModifyAddress"
                    :messageInfo="noteMessage"
                    :orderInfo="orderInfo"
                    v-if="fetchSuccess"
                ></r6>
                <v class="bf4"></v>
                <r7
                    @callCaptain="goToChat"
                    @closeCallHint="handleCloseCallHint"
                    @handleFansCard="handleFansCard"
                    :hasFansCard="fansCardList.length"
                    :orderInfo="orderInfo"
                    :showCallHint="showCallHint"
                    v-if="fetchSuccess"
                ></r7>
                <v class="bf4"></v>
                <block v-if="orderInfo.applicationInfoList && orderInfo.applicationInfoList.length > 0">
                    <v class="btk">
                        <gt :applicationInfoList="orderInfo.applicationInfoList"></gt>
                    </v>
                    <v class="bf4"></v>
                </block>
                <block v-if="orderInfo.subActivityType === SUB_ACTIVITY_TYPE.LOCAL_LIFE">
                    <ow isLocalLiving externalClass="axh" :goodsId="firstGoodsId" v-if="orderInfo.displayType === DISPLAY_TYPE.localLifeServer"></ow>
                    <ow :activityNo="collectionActivityNo" externalClass="axh" v-else></ow>
                </block>
                <vp
                    :localServiceInfo="orderInfo.localServiceInfo"
                    splitLineColor="#f5f5f5"
                    splitLinePosition="bottom"
                    v-if="orderInfo.displayType === DISPLAY_TYPE.localLifeServer && orderInfo.localServiceInfo"
                ></vp>
                <c5 @close="onLocalLifeCouponAppointmentClose" @update="updatePageInfo" :parentOrderSn="orderInfo.parentOrderSn" v-if="isShowLocalLifeCouponAppointmentPopup"></c5>
                <vn @sync="syncUserInfo" :fmtAcgMergedNoListStr="fmtAcgMergedNoListStr" :orderInfo="orderInfo" :vipTagUrl="vipTagUrl"></vn>
                <v class="bf4"></v>
                <block v-if="hasOperationLogEntry">
                    <v @tap.native="switchOperationLogPanel" class="g63">
                        <text class="t">操作记录</text>
                        <v class="bq_">
                            查看
                            <v class="ft5"></v>
                        </v>
                    </v>
                    <v class="bf4"></v>
                </block>
                <f6
                    :TRACKING_INFO="TRACKING_INFO"
                    :collectionActivityNo="collectionActivityNo"
                    externalClass="no-radius-wrapper"
                    :recSceneKey="REC_SCENE_KEY.orderDetail"
                    v-if="fetchSuccess"
                ></f6>
                <v class="ha" v-if="fetchSuccess">
                    <v class="cy6">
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
                                    :class="'bm1 __' + (btn.class || '')"
                                    :data-btn="btn"
                                    v-for="(btn, index) in btnList"
                                    :key="index"
                                >
                                    <e useNew :log="btn.log" observerClass="a1u">
                                        <v class="anb" v-if="btn.showPostRewardIcon && (orderInfo.postRewardAmountYuan || pointConfig.commentsPoint)"></v>
                                        {{ btn.title }}
                                    </e>

                                    <block v-if="btn.showPostRewardIcon && !hidePostRewardTip && (orderInfo.postRewardAmountYuan || pointConfig.commentsPoint)">
                                        <v class="anc" v-if="orderInfo.postRewardAmountYuan">
                                            <e useNew @onImpr="handlePostRewardTipImpr" observerClass="and">
                                                <v>{{ orderInfo.postRewardAmountYuan }}元晒单奖励待领取</v>
                                                <v @tap.native.stop.prevent="closePostRewardTip" class="bq"></v>
                                            </e>
                                        </v>
                                        <v class="anc" v-else>
                                            <v class="and">
                                                <v>{{ pointConfig.commentsPoint }}积分待领取</v>
                                                <v @tap.native.stop.prevent="closePostRewardTip" class="bq"></v>
                                            </v>
                                        </v>
                                        <v class="ane"></v>
                                    </block>
                                </v>
                            </v>
                        </v>
                    </v>
                    <t></t>
                </v>
                <t deltaHeight="92"></t>
            </v>
            <dv @close="hideSubscribeGuide" @subscribe="subscribeMessage" v-if="subscribeGuideVisible"></dv>
            <pa @hiddenNewSubscribeGuide="hiddenNewSubscribeGuide" :limitsLineNumber="orderTemplateList.length" v-if="touchAllGuideDialog"></pa>
            <eu
                useWxShareImageMenu
                @close="hideSharePanel"
                :noTimeline="isMallOrder || isPointOrder || isLocalLifeServerOrder"
                :preLoad="false"
                :shareParams="shareParams"
                :shareTrackingInfo="bottomBarShareTrackingInfo"
                :show="sharePanelVisible"
            ></eu>
            <vq
                @close="hideEvaluatePanel"
                :evaluateData="evaluateData"
                :orderSn="orderInfo.parentOrderSn"
                :ownerUserNo="orderInfo.ownerUserNo"
                :show="evaluatePanelVisible && !showPublicNumberDialog"
                v-if="evaluatePanelVisible"
            ></vq>
            <ct @close="hideRemarkDialog" @submit="updateRemark" :isModify="!!orderInfo.buyerMemo" :remark="orderInfo.buyerMemo" v-if="remarkDialogVisible"></ct>
            <cs
                useCaptainSubscribe
                @closeDialog="closeDialog"
                :captainInfo="captainInfo"
                :locationSubscribeMessage="$gray.locationSubscribeMessage"
                :orderSn="orderSn"
                :publicNumber="publicNumber"
                :refresh="showPublicNumberDialog"
                :userNo="orderInfo.ownerUserNo"
                v-if="orderInfo.ownerUserNo && showPublicNumberDialog"
            ></cs>
            <!-- parse <include src="../../../e/db/a.wxml"></include> -->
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
            <an id="_wxModal"></an>
            <o1 @close="closeRepeatSubscribe" @repeatSubscribe="repeatSubscribe" :subscribeTimes="subscribeTimes" v-if="repeatSubcribeShow"></o1>
            <c @close="hideCustomerCode" closeType="inner" v-if="customerCodeVisible">
                <v class="g6s">
                    <a showImgLoading mode="aspectFit" :src="customerCodeImg" vClass="e_"></a>
                </v>
            </c>
            <i customWXContentSlot overDialog wxModal id="confirmLocallifeModal">
                <v class="ank">
                    <v class="anl">
                        为保障您的权益，请
                        <text>确认享受服务后兑换</text>
                        ，兑换后的权益问题请联系团长
                    </v>
                    <v class="anm">
                        <j externalClass="ann" :src="orderInfo.subOrderList[0].thumbUrl || DEFAULT_GOODS_IMG"></j>
                        <v class="ano">
                            <v class="anp">{{ orderInfo.subOrderList[0].goodsName }}</v>
                            <v class="anq">共{{ orderInfo.subOrderList[0].goodsNumber }}件</v>
                            <v class="anr">¥{{ orderInfo.subOrderList[0].goodsAmountStr }}</v>
                        </v>
                    </v>
                </v>
            </i>
            <c3 id="orderReceiveModal"></c3>
            <gu @close="changeModifyOrderAddressPanel" :customModifyAddress="orderInfo.customModifyAddress" :orderInfo="orderInfo" v-if="showModifyOrderAddressPanel"></gu>
            <p @close="setDataBooleanChange($event, { path: 'showCertificatePanel' })" data-path="showCertificatePanel" :show="showCertificatePanel" title="凭证详情">
                <v class="g60" slot="body">
                    <scroll-view scrollY class="dd">
                        <vm canModify @onDelete="deleteThumbnailByUrl" :frontBillStatus="orderInfo.frontBillStatus" :list="orderInfo.acgPaymentDetailList"></vm>
                    </scroll-view>
                    <hw @confirm="addThumbnail" okText="上传凭证"></hw>
                </v>
            </p>
            <c7 @cancelAll="bg" @cancelSingle="bf" @hide="ba" :subActivityType="orderInfo.subActivityType" v-if="chooseCancelDialogVisible"></c7>
            <c8 toC @close="be" @confirm="bb" :item="orderInfo" v-if="singleCancelDialogVisible"></c8>
            <c9
                :afterFullRefund="false"
                @cancel="closeCancelOrderDialog"
                @confirm="handleCancelOrder"
                :subActivityType="orderInfo.subActivityType"
                v-if="cancelOrderDialogVisible"
            ></c9>
            <p show @close="closeFansCardPanel" title="扫码添加团长" v-if="showFansCardPanel">
                <v class="g61" slot="body">
                    <scroll-view scrollY class="g62">
                        <v @tap.native="previewFansCard($event, { index })" class="dxt" :data-index="index" v-for="(item, index) in fansCardList" :key="index">
                            <a :src="item.fansCard.cardUrl" vClass="m1"></a>

                            <v class="eot">
                                <v class="bkt">{{ item.fansCard.cardName }}</v>
                                <v class="eou">{{ item.fansCard.cardDesc }}</v>
                            </v>

                            <v class="a1a">添加团长</v>
                        </v>
                    </scroll-view>
                    <t></t>
                </v>
            </p>
            <cw
                :activityNo="collectionActivityNo"
                @close="handleAcgNicknameDialog"
                @modify="modifyAcgNickname"
                :nickname="orderInfo.acgExclusiveNickName"
                v-if="showOrderNicknameDialog"
            ></cw>
            <vl @onClose="switchOperationLogPanel" :orderSn="orderInfo.parentOrderSn" v-if="showOperationLogPanel"></vl>
            <c @close="handleShowVirtualPhone" closeType="inner" v-if="showVirtualPhoneDialog">
                <v class="g64">
                    <v class="g65">取件可能需要虚拟号</v>
                    <v class="g66">若团长通过"批量导出"方式发货，商品包裹会通过虚拟号码发货，取件可出示虚拟号</v>
                    <v class="g66">{{ orderInfo.receiverMobileVirtualNumber }}-{{ orderInfo.receiverMobileVirtualExtensionNumber }}</v>
                    <v @tap.native="handleShowVirtualPhone" class="g67">我知道了</v>
                </v>
            </c>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var r = require('../../../c');
var a = require('../../$/a5');
var i = require('../../$/i8');
require('../../../n/bh/a');
var s;
var o = require('../../c');
var n = require('../../$/e3');
var d = require('../../$/he');
var l = require('../../$/li');
var c = require('../../$/h');
var h = require('../../$/j0');
var u = require('../../$/iu');
var f = require('../../$/k3');
var p = require('../../$/j2');
var m = require('../../$/c5');
var g = (0, r._)(function (e) {
    if (void 0 === e) {
        e = '';
    }
    if (e) {
        return (0, r.f)(
            (0, r.b)(
                t(
                    t({}, i.g),
                    {},
                    {
                        data: {
                            site_no: e
                        }
                    }
                )
            ),
            function (e) {
                if (e && e.result) {
                    var t = e.result;
                    var { lat: a = '', lng: i = '' } = t;
                    if (a && i) {
                        uni.openLocation({
                            latitude: +a,
                            longitude: +i,
                            fail() {
                                (0, r.h)({
                                    title: '请稍后重试',
                                    icon: 'none'
                                });
                                (0, r.aJ)({
                                    msg: 'wx openLoaction fail'
                                });
                            }
                        });
                    } else {
                        (0, r.h)({
                            title: '暂未查到相关地址',
                            icon: 'none'
                        });
                    }
                } else {
                    (0, r.h)({
                        title: '请稍后重试',
                        icon: 'none'
                    });
                    (0, r.aJ)({
                        msg: 'get openLoaction lat and lng fail'
                    });
                }
            }
        );
    }
});
var _ = t(
    {
        data: {
            orderInfoLoadError: false
        }
    },
    {
        handleLoadErrorImpr() {
            this.$impr({
                page_el_sn: 5260209
            });
        },
        handleLoadOrderInfoError(e) {
            var { orderSn: t } = this;
            var a = !!this.$query.is_from_order_checkout;
            var i = !!this.$query.msgid;
            this.$impr({
                page_el_sn: 5260210,
                extParams: {
                    order_sn: t,
                    is_from_order_checkout: a ? 1 : 0,
                    error_code: e.errorCode
                }
            });
            var s = {
                hintText: '页面加载失败，请点击刷新按钮',
                type: 'network',
                showReload: !i
            };
            if (90002 === e.errorCode) {
                s.hintText = '该订单已删除';
                s.type = 'remove';
                s.showReload = false;
            }
            this.setData({
                errorInfo: s,
                orderInfoLoadError: true
            });
            if (i || !t) {
                (0, r.dz)({
                    url: r.L.complexOrderList,
                    params: {
                        page_type: 'c'
                    }
                });
            } else {
                if (this.hasAutoTry) {
                    return;
                }
                this.hasAutoTry = true;
                this.handleTryAgain();
            }
        },
        handleManualTryAgain() {
            clearTimeout(this.reTryTimer);
            this.loadOrderInfo();
        },
        handleTryAgain() {
            if (this.reTryTimer) {
                clearTimeout(this.reTryTimer);
            }
            this.reTryTimer = setTimeout(() => {
                this.loadOrderInfo();
            }, 2000);
        }
    }
);
var v = {
    checkSubscribe() {
        var that = this;
        var t = this.$query.is_from_order_checkout;
        r.cA.getInstance().then(function (a) {
            if (void 0 === a) {
                a = {};
            }
            var { orderSuccess: i } = (0, r.k)(a, 'templateVoMap') || {};
            that.setData({
                orderTemplateList: i || []
            });
            if (t) {
                that.guideAndSubscribe();
            }
        });
    },
    guideAndSubscribe: (0, r._)(function () {
        var that = this;
        var { orderTemplateList: t } = that;
        return (0, r.f)((0, r.F)(t), function (t) {
            var { allAuth: r, mainSwitch: a, canUseRequestSubscribeFunc: i } = t;
            if (i && a) {
                r
                    ? that.subscribeMessage()
                    : that.setData({
                          subscribeGuideVisible: true
                      });
            }
        });
    }),
    hideSubscribeGuide() {
        this.setData({
            subscribeGuideVisible: false
        });
    },
    subscribeMessage: (0, r._)(function (e) {
        if (void 0 === e) {
            e = {
                repeat: false
            };
        }
        var that = this;
        var { orderTemplateList: a, subscribeTimes: i, orderSn: s } = that;
        return (0, r.f)((0, r.F)(a), function (o) {
            var { allAccept: n, allAuth: d } = o;
            (null == e ? void 0 : e.repeat) ||
                that.setData({
                    subscribeTimes: 0
                });
            d ||
                0 !== i ||
                that.setData({
                    touchAllGuideDialog: true
                });
            (0, r.cz)({
                templateList: a,
                orderSn: s,
                scene: 'orderDetail',
                directLog: true,
                onComplete: () => {
                    that.setData({
                        touchAllGuideDialog: false
                    });
                },
                onAcceptSuccess: () => {
                    n ||
                        that.$showToast({
                            title: '订阅成功'
                        });
                }
            });
        });
    }),
    hiddenNewSubscribeGuide() {
        this.setData({
            touchAllGuideDialog: false
        });
    },
    onCompleteSbuscribe() {
        this.setData({
            touchAllGuideDialog: false
        });
    },
    clickSubscribeButton() {
        if (0 === this.subscribeTimes) {
            this.setData({
                touchAllGuideDialog: true
            });
        }
    },
    closeRepeatSubscribe() {
        this.setData({
            repeatSubcribeShow: false
        });
    },
    repeatSubscribe() {
        this.setData({
            repeatSubcribeShow: false
        });
        this.guideComponent = this.zpSelectComponent('#publicNumberGuide');
        if (this.guideComponent) {
            this.guideComponent.guideSubscribe();
        }
    },
    subscribeSuccess(e) {
        var { success: t } = (0, r.g)(e);
        if (t) {
            var { subscribeTimes: a } = this;
            if ((a += 1) < 20) {
                this.setData({
                    subscribeTimes: a,
                    repeatSubcribeShow: true
                });
            }
        }
    }
};
var S = t(
    {
        data: {
            orderTemplateList: [],
            subscribeGuideVisible: false,
            touchAllGuideDialog: false,
            subscribeTimes: 0,
            repeatSubcribeShow: false
        },
        guideComponent: null
    },
    v
);
var b = 'receive';
var y = 'apply_after_sales';
var I = 'after_sales_detail';
var O = 'share';
var T = 'buy_more';
var L = 'remove';
var D = 'share_order';
var w = 'receive_local_life';
var A = 'Scheduling';
var C = 'APPLY_SCHEDULING';
var k = 'ADD_GOODS';
var P = 'concat_official';
var N = 'APPOINTMENT_TIME';
var E =
    (e(
        e(
            e(
                e(
                    e(
                        e(
                            e(
                                e(
                                    e(
                                        e((s = {}), L, {
                                            key: L,
                                            title: '删除订单',
                                            sort: 0
                                        }),
                                        y,
                                        {
                                            key: y,
                                            title: '申请退款',
                                            sort: 1
                                        }
                                    ),
                                    I,
                                    {
                                        key: I,
                                        title: '售后详情',
                                        sort: 2
                                    }
                                ),
                                O,
                                {
                                    key: O,
                                    title: '去分享',
                                    sort: 3
                                }
                            ),
                            T,
                            {
                                key: T,
                                title: '再来一单',
                                class: 'green',
                                sort: 4
                            }
                        ),
                        N,
                        {
                            key: N,
                            title: '预约时间',
                            sort: 5
                        }
                    ),
                    D,
                    {
                        key: D,
                        title: '立即晒单',
                        class: 'green',
                        sort: 5,
                        log: 6148597
                    }
                ),
                b,
                {
                    key: b,
                    title: '确认收货',
                    class: 'green',
                    sort: 6,
                    log: 6148598
                }
            ),
            w,
            {
                key: w,
                title: '确认兑换',
                sort: 7,
                class: 'green'
            }
        ),
        A,
        {
            key: A,
            title: '排表',
            sort: 1.2
        }
    ),
    e(
        e(
            e(s, C, {
                key: C,
                title: '撤排',
                sort: 1.3
            }),
            k,
            {
                key: k,
                title: '追加商品',
                sort: 1.1
            }
        ),
        P,
        {
            key: P,
            title: '联系官方售后',
            sort: 8,
            class: 'green'
        }
    ));
(0, a.p)({
    pageProperties: o.ab,
    mixins: [r.gp, r.ja, _, c.m, S, r.gf, r.g0, r.gl],
    pageNumber: 1,
    reTryTimer: 0,
    collectionActivityNo: '',
    scene: 0,
    operationLogComp: null,
    data: {
        showPublicNumberDialog: false,
        publicNumber: r.bJ.ORDER_DETAIL_DIALOG,
        ACTION_PROP: r.bJ,
        SHIPPING_STATUS: r.d9,
        GIFT_ORDER_STATUS: d.G,
        DISPLAY_TYPE: r.bG,
        bottomBarShareTrackingInfo: {
            poster: 2534134,
            share: 1341831,
            activityNo: ''
        },
        pointConfig: {},
        shareParams: {},
        isShare: true,
        activityStatus: true,
        hasMore: true,
        orderUserList: [],
        orderInfo: {},
        shareText: '',
        imageUrl: '',
        isMallOrder: false,
        isPointOrder: false,
        isLocalLifeServerOrder: false,
        orderSn: '',
        shareMissionSn: '',
        showCallHint: false,
        collectionActivityNo: '',
        showMoreBtnList: false,
        customerCodeImg: '',
        firstGoodsId: '',
        ORDER_STATUS: r.U,
        vipTagUrl: '',
        $gray: {
            locationSubscribeMessage: false
        },
        fetchSuccess: false,
        SUB_ACTIVITY_TYPE: r.S,
        evaluatePanelVisible: false,
        evaluateData: {},
        TRACKING_INFO: {
            HOT_FEED_ITEM_IMPR: 5458606,
            HOT_FEED_ITEM_CLICK: 5458607
        },
        captainInfo: {},
        DEFAULT_GOODS_IMG: (0, r.ed)(),
        noShippingAddress: {},
        noShippingCities: {},
        addressId: 0,
        showModifyOrderAddressPanel: false,
        orderShareTicket: '',
        hidePostRewardTip: false,
        assistOrderFreeContent: {},
        acgPaymentImageList: [],
        fansCardList: [],
        showFansCardPanel: false,
        fmtAcgMergedNoListStr: '',
        showCertificatePanel: false,
        FrontBillStatus: r.d6,
        MAX_IMG_NUM: 30,
        showOrderNicknameDialog: false,
        isShowLocalLifeCouponAppointmentPopup: false,
        REC_SCENE_KEY: m.R,
        showOperationLogPanel: false,
        showVirtualPhoneDialog: false
    },
    hasShowAfterSalesDetailOnFirstLoad: false,
    fromVerifyMsg: false,
    onUnload() {
        if (this.reTryTimer) {
            clearTimeout(this.reTryTimer);
        }
    },
    onSignIn: (0, r._)(function () {
        var that = this;
        var t = that.$query.order_sn || that.$query.orderSn;
        var { from_verify_msg: a } = that.$query;
        that.setData({
            orderSn: t
        });
        that.fromVerifyMsg = !!a;
        return (0, r.f)(
            that
                .loadOrderInfo({
                    needLoading: true
                })
                .catch(r.e),
            function (t) {
                if (t) {
                    that.queryFansCard();
                    that.loadCloudInfo();
                    that.loadNoteMessageData();
                    that.checkGetNewUserProfile();
                    that.initEnterpriseWeChat();
                    that.updateServicePromise();
                    that.loadPointConfig();
                    that.queryassistOrderFreeData();
                    that.queryOperationLog();
                }
            }
        );
    }),
    onShow() {
        if (this.hasShow) {
            this.ax();
        }
    },
    updateServicePromise() {
        var e = '';
        var { shippingStatus: t, expressType: a, servicePromise: { promiseTagList: i = [] } = {} } = this.orderInfo;
        if (!t && a === r.bE.express) {
            var s = i.find((e) => e.key === r.di.DELIVERY_TIME);
            if (s) {
                e = s.deadLine > Date.now() + 259200000 ? '此订单预计在' + r.N.formatTime(s.deadLine, 'YYYY/MM/dd hh:mm') + '前发货' : '';
            }
        }
        this.setData({
            promiseDeadLine: e
        });
    },
    initEnterpriseWeChat() {
        var { orderInfo: { ownerUserNo: e = '' } = {} } = this;
        this.initContactUrl(e);
    },
    loadOrderInfo: (0, r._)(function (e) {
        var { needLoading: a = false } = void 0 === e ? {} : e;
        var i = false;
        var that = this;
        var o = {};
        return (0, r.n)(
            (0, r.o)(
                function () {
                    if (a) {
                        that.$showLoading();
                    }
                    return (0, r.f)(
                        (0, r.b)(
                            t(
                                t({}, r.fy),
                                {},
                                {
                                    data: {
                                        parent_order_sn: that.orderSn
                                    },
                                    noErrorToast: true
                                }
                            )
                        ),
                        function (e) {
                            o = e;
                            if (a) {
                                that.$hideLoading();
                            }
                        }
                    );
                },
                function (e) {
                    if (a) {
                        that.$hideLoading();
                    }
                    that.handleLoadOrderInfoError(e);
                    i = true;
                    return false;
                }
            ),
            function (e) {
                if (i) {
                    return e;
                }
                var t = (0, r.k)(o, 'result.order') || {};
                var { activityNo: a, afterSalesStatus: n, giftOrderMap: d = {}, displayType: l } = t;
                that.loadShareImageUrl(a);
                that.collectionActivityNo = a;
                Object.assign(t, (0, r.ec)(t));
                var c = t.activityStatus === r.M.DOING;
                var h = t.activityShareable;
                h || (0, r.g2)();
                c || that.hideShareMenu();
                var u = l === r.bG.mall;
                var f = (0, r.ej)(l);
                var p = l === r.bG.localLifeServer;
                var m = (0, r.k)(t, 'subOrderList[0].goodsId') || '';
                var g = (0, r.k)(t, 'acgOrderInfo.acgMergedNoList') || [];
                Object.assign(t, {
                    postRewardAmountYuan: t.commentsRewardAmount > 0 ? r.N.price(t.commentsRewardAmount, 100) : ''
                });
                return (0, r.f)(
                    that.initShareInfo({
                        isMallOrder: u,
                        isPointOrder: f,
                        isLocalLifeServerOrder: p,
                        collectionActivityNo: a,
                        firstGoodsId: m,
                        ownerNickName: t.ownerNickName,
                        ownerUserNo: t.ownerUserNo
                    }),
                    function () {
                        var e;
                        var i = (0, r.k)(t, 'acgOrderInfo.paymentImgList') || [];
                        that.setData(
                            {
                                fetchSuccess: true,
                                orderInfoLoadError: false,
                                isMallOrder: u,
                                isPointOrder: f,
                                isLocalLifeServerOrder: p,
                                collectionActivityNo: a,
                                activityStatus: c,
                                afterSalesStatus: n,
                                orderInfo: t,
                                captainInfo: {
                                    nickName: t.ownerNickName,
                                    avatar: t.ownerAvatar
                                },
                                isShare: h,
                                giftOrderMap: ((e = d), void 0 === e && (e = {}), Object.values(e).reduce((e, t) => ((e[t.hostSubOrderSn] = t), e), {})),
                                firstGoodsId: m,
                                acgPaymentImageList: i.map((e) => ({
                                    url: e
                                })),
                                fmtAcgMergedNoListStr: g.join('、')
                            },
                            (0, r._)(function () {
                                that.getCostTemplate();
                                that.updateOperationBtn();
                                that.initShareParams();
                                return (0, r.f)(that.initVipInfo(), function () {
                                    that.memberEvaluate();
                                });
                            })
                        );
                        return true;
                    }
                );
            }
        );
    }),
    loadPointConfig: (0, r._)(function () {
        var that = this;
        return (0, r.f)(
            that
                .$baseRequest({
                    url: '/api/order_comments/user/query_comments_relate_external_award',
                    method: 'GET',
                    $c: true,
                    $e: true,
                    data: {
                        parent_order_sn: that.orderSn
                    }
                })
                .catch(r.e),
            function (t) {
                if (null == t ? void 0 : t.result) {
                    var { commentsPoint: a = 0, pointMallPrizeInfo: i = '' } = (0, r.k)(t || {}, 'result.pointMallCommentsAwardVo') || {};
                    that.setData({
                        pointConfig: {
                            commentsPoint: a,
                            prizeStr: i
                        }
                    });
                }
            }
        );
    }),
    getCostTemplate: (0, r._)(function () {
        var that = this;
        var { collectionActivityNo: a, orderInfo: i } = that;
        var { expressType: s, subOrderList: o, aggregateStatus: n } = i || {};
        if (s === r.bE.express && n === r.U.PAY) {
            var d = (o || []).map((e) => e.goodsId);
            return (0, r.f)(
                that
                    .$baseRequest(
                        t(
                            t({}, u.q),
                            {},
                            {
                                data: {
                                    activityNo: a,
                                    goodsIdList: [...new Set(d)]
                                }
                            }
                        )
                    )
                    .catch(r.e),
                function (t) {
                    if (null == t ? void 0 : t.result) {
                        var { noShippingAreas: r = [], cityIdBlackList: a = [] } = t.result;
                        var i = r.reduce((e, t) => ((e[t] = true), e), {});
                        var s = a.reduce((e, t) => ((e[t] = true), e), {});
                        that.setData({
                            noShippingAddress: i,
                            noShippingCities: s
                        });
                    }
                }
            );
        }
    }),
    initShareInfo: (0, r._)(function (e) {
        var {
            isMallOrder: a = false,
            isPointOrder: i = false,
            isLocalLifeServerOrder: s = false,
            collectionActivityNo: o = '',
            firstGoodsId: n = '',
            ownerNickName: d = '',
            ownerUserNo: c = ''
        } = e;
        var that = this;
        var { orderSn: u } = that;
        return (0, r.D)(function () {
            if (a) {
                var e = c;
                var f = u;
                return (0, r.f)(
                    l.q.call(that, {
                        collectionActivityNo: o,
                        shopUserNo: e,
                        parentOrderSn: f
                    }),
                    function (r) {
                        l.p.call(
                            that,
                            t(
                                t({}, r),
                                {},
                                {
                                    shopName: d,
                                    collectionActivityNo: o,
                                    shopUserNo: e,
                                    goodsId: n
                                }
                            )
                        );
                    }
                );
            }
            i
                ? l.a
                      .call(that, {
                          collectionActivityNo: o,
                          goodsId: n
                      })
                      .then((e) => {
                          l.b.call(
                              that,
                              t(
                                  t({}, e),
                                  {},
                                  {
                                      orderSn: u,
                                      userNo: (0, r.ae)()
                                  }
                              )
                          );
                      })
                : s &&
                  that.$prepareShare(
                      {
                          cardMsgFromServer: {
                              path: r.L.localLivingActivity,
                              shareScene: 95,
                              parentOrderSn: u,
                              owner_user_no: c,
                              params: {
                                  goods_id: n,
                                  owner_user_no: c,
                                  paramsFromServer: ['ticket']
                              }
                          }
                      },
                      95
                  );
        });
    }),
    loadNoteMessageData() {
        var { orderSn: e } = this;
        if (e) {
            this.$baseRequest({
                url: '/api/ktt_gateway/message/query/send/record',
                $c: true,
                $e: true,
                data: {
                    inner_message_type: 1,
                    biz_sn_list: [e],
                    page_number: 1,
                    page_size: 1
                }
            }).then((e) => {
                var t = e.result || {};
                var { messageFullContentVoList: r } = t;
                if (r && r.length) {
                    var a = r[0];
                    if (a && a.title) {
                        var { title: i, firstContent: s } = a;
                        var o = '【' + i + '】：' + s;
                        this.setData({
                            noteMessage: o
                        });
                    }
                }
            });
        }
    },
    memberEvaluate: (0, r._)(function () {
        var that = this;
        var { ownerUserNo: a, parentOrderSn: i } = that.orderInfo;
        return (0, r.f)(
            that
                .$baseRequest(
                    t(
                        t({}, o.ac),
                        {},
                        {
                            data: {
                                orderSn: i,
                                ownerUserNo: a
                            }
                        }
                    )
                )
                .catch(r.e),
            function (t) {
                var a = (0, r.k)(t || {}, 'questionDtlList') || {};
                if (a && a.length > 0) {
                    that.setData({
                        evaluatePanelVisible: true,
                        evaluateData: t
                    });
                }
            }
        );
    }),
    loadCloudInfo: (0, r._)(function () {
        var that = this;
        return (0, r.f)(that._a4(), function (t) {
            t ||
                that.setData({
                    showCallHint: true
                });
        });
    }),
    handleBuy() {
        var e;
        var { orderInfo: t = {} } = this;
        this.$click({
            page_el_sn: 1341832,
            extParams: {
                goods_list: null === (e = t.subOrderList) || void 0 === e ? void 0 : e.map((e) => e.goodsId)
            }
        });
        this._a1({
            order: t,
            ocScene: '30'
        });
    },
    onCaptainPage() {
        this.$click({
            page_el_sn: 2534136
        });
        var { orderInfo: e } = this;
        var { ownerUserNo: t = '' } = e;
        t === (((0, r.h8)() || {}).userNo || (0, r.ae)())
            ? (0, r.O)({
                  url: r.L.personal
              })
            : (0, r.O)({
                  url: r.L.captain,
                  params: {
                      user_no: t
                  }
              });
    },
    handleTapRefundIcon: (0, r._)(function () {
        var that = this;
        var { orderInfo: t = {} } = that;
        return (0, r.f)(that.a6(t), function (t) {
            if (t) {
                that.$addNextShowCallback(() => {
                    if (that.handleCustomerConfirmRefund) {
                        that.handleCustomerConfirmRefund();
                    }
                });
            }
        });
    }),
    handleCustomerConfirmRefund() {
        this.loadOrderInfo({
            needLoading: true
        }).catch(r.e);
        this.queryassistOrderFreeData();
    },
    forwardOrderAfterSales() {
        var { orderSn: e } = this;
        this.$addNextShowCallback(() => {
            this.loadOrderInfo();
        });
        (0, r.O)({
            url: r.L.orderAfterSales,
            params: {
                order_sn: e
            }
        });
    },
    syncUserInfo(e) {
        var { userInfo: t } = (0, r.g)(e);
        if (t && t.avatar) {
            var { orderInfo: a } = this;
            a.avatar = t.avatar;
            a.nickName = t.nickName;
            this.setData({
                orderInfo: a
            });
        }
    },
    hideShareMenu() {
        this.setData(
            {
                activityStatus: false
            },
            () => {
                (0, r.g2)();
            }
        );
    },
    loadShareImageUrl: (0, r._)(function (e) {
        var that = this;
        return (0, r.n)(
            (0, r.o)(function () {
                var { orderSn: a } = that;
                return (0, r.f)(
                    that.$generalShareTicket(
                        {
                            data: {
                                shareScene: 4,
                                collectionActivityNo: e,
                                parentOrderSn: a,
                                params: {
                                    parentOrderSn: a
                                }
                            }
                        },
                        false
                    ),
                    function (e) {
                        var { result: a } = e || {};
                        var i = null == a ? void 0 : a.imageUrl;
                        if (i) {
                            (0, r.eF)(i)
                                .then((e) => {
                                    that.setData({
                                        imageUrl: e.tempFilePath
                                    });
                                })
                                .catch(r.e);
                        }
                        that.setData({
                            shareText: null == a ? void 0 : a.shareText,
                            imageUrl: i,
                            shareMissionSn: null == a ? void 0 : a.gamePlaySn,
                            orderShareTicket: null == a ? void 0 : a.ticket
                        });
                    }
                );
            }, r.q),
            function () {
                that.scene = 4;
            }
        );
    }),
    onShareOrderReport() {
        var { orderShareTicket: e } = this;
        if (e) {
            this.$baseRequest(
                t(
                    t({}, p.s),
                    {},
                    {
                        data: {
                            ticket: e,
                            clickShare: true
                        }
                    }
                )
            ).catch(r.e);
        }
    },
    onShareAppMessage() {
        var { collectionActivityNo: e } = this;
        var { imageUrl: a, orderInfo: i, shareText: s, isMallOrder: o, isPointOrder: n, shareMissionSn: d, isLocalLifeServerOrder: c, orderShareTicket: h } = this;
        var u = (0, r.k)(i, 'subOrderList.0') || {};
        var f = (0, r.k)(i, 'subActivityType');
        var p = (0, r.k)(this, '$currentPage.pageProperties.page_sn') + '_sharepanel_card';
        this.onShareOrderReport();
        return o
            ? this.$share({
                  type: r.gn.mall,
                  defaultShareInfo: (0, r.j9)({
                      shopName: i.ownerNickName,
                      collectionActivityNo: e
                  })
              })
            : n
            ? this.$share({
                  type: '33',
                  extUrlParams: {
                      _x_ref_share_src: p
                  },
                  defaultShareInfo: (0, l.g)({
                      collectionActivityNo: e
                  })
              })
            : c
            ? this.$share({
                  type: 95,
                  defaultShareInfo: r.gx
              })
            : (this.$prepareShare(
                  {
                      card: {
                          imageUrl: a || u.thumbUrl,
                          title: s || u.goodsName,
                          path: r.L.activity,
                          params: t(
                              t({}, this.k()),
                              {},
                              {
                                  collection_activity_no: e,
                                  share_mission_sn: d,
                                  _x_ref_share_src: p,
                                  checkoutTicket: h
                              }
                          ),
                          subActivityType: f
                      }
                  },
                  this.scene
              ),
              this.$share({
                  type: this.scene,
                  defaultShareInfo: r.gx
              }));
    },
    checkGetNewUserProfile: (0, r._)(function () {
        var that = this;
        return (0, r.f)(
            that.checkShowProfileDialog({
                profileScene: 'orderDetail',
                profileTitle: '',
                profileText: '登录后可掌握团长的最新团购消息',
                isModal: true,
                closeOnFail: true,
                onClose: () => {
                    that.nextStepAfterProfileDialog();
                }
            }),
            function (t) {
                if (0 !== t) {
                    that.nextStepAfterProfileDialog();
                }
            }
        );
    }),
    nextStepAfterProfileDialog() {
        this.checkSubscribe();
        this.setData({
            showPublicNumberDialog: true
        });
    },
    handleCloseCallHint() {
        if (this.showCallHint) {
            this._a5();
            this.setData({
                showCallHint: false
            });
        }
    },
    goToChat() {
        var {
            collectionActivityNo: e,
            orderInfo: { ownerUserNo: t, parentOrderSn: a, orderAmountStr: i, subOrderList: s, activityTitle: o }
        } = this;
        if (e) {
            this.handleCloseCallHint();
            var n = {
                orderItem: this.orderInfo
            };
            r.J.trigger(181, n);
            r.gr.call(this, {
                toUserNo: t,
                contactUrl: this.enterpriseWeChatContactUrl,
                contactUrlParams: {
                    o: a
                },
                enterpriseExtParams: r.jg.call(this, {
                    orderSn: a,
                    orderAmountStr: i,
                    thumbUrl: (0, r.k)(s, '0.thumbUrl') || r.ar[0],
                    activityTitle: o
                }),
                extraParams: {
                    is_need_auto_send: 1
                }
            });
        }
    },
    initShareParams() {
        var { orderInfo: e, bottomBarShareTrackingInfo: r } = this;
        var { activityNo: a = '', parentOrderSn: i = '' } = e;
        this.setData({
            shareParams: {
                dataOnly: 1,
                parentOrderSn: i,
                collectionActivityNo: a,
                shareScene: 4
            },
            bottomBarShareTrackingInfo: t(
                t({}, r),
                {},
                {
                    activityNo: a
                }
            )
        });
    },
    initVipInfo: (0, r._)(function () {
        var that = this;
        var { activityNo: a = '', ownerUserNo: i = '' } = that.orderInfo || {};
        return (0, r.f)(
            (0, r.b)(
                t(
                    t({}, h.q),
                    {},
                    {
                        data: {
                            group_owner_user_no: i,
                            activity_no: a
                        }
                    }
                )
            ).catch(() => null),
            function (t) {
                if (t && t.result) {
                    var { isVip: a, vipLevel: i, hasVipRule: s } = t.result;
                    if (s && a) {
                        var o = (0, r.h4)(i);
                        that.setData({
                            vipTagUrl: o ? (0, r.u)(o) : ''
                        });
                    }
                }
            }
        );
    }),
    showRemarkDialog() {
        var { orderInfo: e } = this;
        var { parentOrderSn: t = '', shippingStatus: a } = e || {};
        a !== r.d9.SEND && a !== r.d9.PART_SEND
            ? t && this._aR()
            : this.$showToast({
                  icon: 'none',
                  title: '发货后无法修改备注，请联系团长解决'
              });
    },
    hideRemarkDialog() {
        this._aT();
    },
    updateRemark: (0, r._)(function (e) {
        var that = this;
        var { remark: a = '' } = e.detail;
        var { orderInfo: i } = that;
        var { parentOrderSn: s = '' } = i || {};
        return (0, r.f)(
            that._aS({
                remark: a,
                parentOrderSn: s
            }),
            function (e) {
                if (e) {
                    that.setData(
                        Object.assign(
                            {
                                'orderInfo.buyerMemo': a
                            },
                            that.updatePublicNumberGuide(r.bJ.INDEX_COMMENT_DIALOG)
                        )
                    );
                }
            }
        );
    }),
    getLocation(e) {
        var { siteNo: t } = (0, r.g)(e);
        g(t);
    },
    handleShare() {
        var { orderInfo: e } = this;
        if (e.displayType !== r.bG.wheel) {
            this.setData({
                sharePanelVisible: true
            });
        }
    },
    hideSharePanel() {
        this.setData({
            sharePanelVisible: false
        });
    },
    hideEvaluatePanel() {
        this.setData({
            evaluatePanelVisible: false
        });
    },
    closeDialog() {
        this.setData({
            showPublicNumberDialog: false
        });
    },
    doNothing() {},
    updateOperationBtn() {
        var { orderInfo: e, isShare: a } = this;
        this.setData(
            t(
                {},
                ((e, a) => {
                    var i = [];
                    var s = [];
                    var o = {};
                    var {
                        afterSalesStatus: n,
                        displayType: d,
                        subActivityType: l,
                        shippingStatus: c,
                        commentsStatus: h,
                        cancelStatus: u,
                        availableActionList: f,
                        aggregateStatus: p,
                        activityStatus: m,
                        kttOrderAvailableActionList: g,
                        isFullRefund: _
                    } = e;
                    var v = [0, 4, 8, 9].includes(n);
                    var S = l === r.S.LOCAL_LIFE && c === r.d9.RECEIVED;
                    if (v && !S) {
                        o[y] = true;
                    }
                    if ((0, r.en)(e)) {
                        o[N] = true;
                    }
                    var $ = g && g.includes(100);
                    if ($) {
                        o[P] = true;
                    }
                    v || (o[I] = true);
                    if (a && d !== r.bG.wheel) {
                        o[O] = true;
                    }
                    if ((0, r.eo)(e)) {
                        o[b] = true;
                    }
                    if (h === r.eh.ABLE && c === r.d9.RECEIVED && u !== r.ep.CANCELLED) {
                        o[D] = true;
                    }
                    if (u === r.ep.CANCELLED || c === r.d9.RECEIVED || _) {
                        s.push(E[L]);
                    }
                    if (l === r.S.LOCAL_LIFE && c === r.d9.SEND && u === r.ep.PRESERVED) {
                        var R = (0, r.k)(e, 'subOrderList[0].voucherList[0]');
                        var { isKttCode: M } = (0, r.eq)(R, e);
                        if (M) {
                            o[w] = true;
                        }
                    }
                    if (l === r.S.ACG_GOODS) {
                        o = {};
                        if (f && (null == f ? void 0 : f.includes(11))) {
                            o[C] = true;
                        }
                        v || (o[I] = true);
                        o[A] = true;
                        if (p === r.U.TO_PAY && m === r.er.OPENING) {
                            o[k] = true;
                        }
                    }
                    o[T] = true;
                    i = Object.keys(o)
                        .filter((e) => o[e])
                        .map((e) => {
                            var a = E[e];
                            switch (e) {
                                case I:
                                    var i = a.title;
                                    var s = a.class;
                                    [3, 5].includes(n) ? (i = '待团长处理') : 6 === n ? ((i = '待团员退货'), (s = 'red')) : 7 === n && (i = '待团长收货');
                                    return t(
                                        t({}, a),
                                        {},
                                        {
                                            title: i,
                                            class: s
                                        }
                                    );
                                case D:
                                    return t(
                                        t({}, a),
                                        {},
                                        {
                                            title: l === r.S.TEST ? '立即评价' : a.title,
                                            showPostRewardIcon: h === r.eh.ABLE
                                        }
                                    );
                                case b:
                                    return t(
                                        t({}, a),
                                        {},
                                        {
                                            showPostRewardIcon: h === r.eh.ABLE
                                        }
                                    );
                            }
                            return t({}, a);
                        })
                        .sort((e, t) => e.sort - t.sort);
                    var q = s.length > 0 || $ ? 3 : 4;
                    if (i.length > q) {
                        s = s.concat(i.slice(0, i.length - 3)).sort((e, t) => t.sort - e.sort);
                        i = i.slice(-3);
                    }
                    var [x] = i.filter((e) => 'green' === e.class).slice(-1);
                    if (x) {
                        i = i.map((e) =>
                            'green' === e.class && e.key !== x.key
                                ? t(
                                      t({}, e),
                                      {},
                                      {
                                          class: void 0
                                      }
                                  )
                                : e
                        );
                    }
                    return {
                        btnList: i,
                        moreBtnList: s
                    };
                })(e, a)
            ),
            () => {
                var t = [0, 4, 8, 9].includes(e.afterSalesStatus);
                this.showAfterSalesDetailOnFirstLoad(t);
            }
        );
    },
    hideMoreBtn() {
        this.setData({
            showMoreBtnList: false
        });
    },
    showMoreBtn() {
        this.showMoreBtnList ||
            this.setData({
                showMoreBtnList: true
            });
    },
    handleReceiveGoods: (0, r._)(function () {
        var e;
        var t;
        var that = this;
        var { orderInfo: i } = that;
        return (0,
        r.f)(null === (t = null === (e = that.zpSelectComponent('#orderReceiveModal')) || void 0 === e ? void 0 : e.showReceiveModal) || void 0 === t ? void 0 : t.call(e, [i]), function (e) {
            if (null == e ? void 0 : e.confirm) {
                return (0, r.f)(that._a2(i.parentOrderSn, that.fromVerifyMsg ? r.ev.VERIFY_MSG : r.ev.DEFAULT), function (e) {
                    if (e) {
                        i.commentsStatus === r.eh.ABLE
                            ? (that.$showToast({
                                  title: '已确认收货，正在前往晒单...'
                              }),
                              setTimeout(() => {
                                  that.forwardShareOrder(r.em.ORDER_DETAIL_RECEIVE);
                              }, 800))
                            : (that.$showToast({
                                  title: '签收成功'
                              }),
                              setTimeout(() => {
                                  that.loadOrderInfo();
                              }, 500));
                    }
                });
            }
        });
    }),
    onLocalLifeCouponAppointmentClose() {
        this.setData({
            isShowLocalLifeCouponAppointmentPopup: false
        });
    },
    handleBtnClick(e) {
        var { btn: t } = (0, r.g)(e);
        switch (
            ((null == t ? void 0 : t.log) &&
                this.$click({
                    page_el_sn: null == t ? void 0 : t.log
                }),
            t.key)
        ) {
            case 'call_captain':
                this.goToChat();
                break;
            case y:
                this.handleTapRefundIcon();
                break;
            case I:
                this.forwardOrderAfterSales();
                break;
            case O:
                this.handleShare();
                break;
            case T:
                this.handleBuy();
                break;
            case b:
                this.handleReceiveGoods();
                break;
            case L:
                this.handleRemoveOrder();
                break;
            case D:
                this.handleTapShareOrder();
                break;
            case w:
                this.handleConfirmLocalLifeCode();
                break;
            case A:
                this.handleTapScheduling();
                break;
            case C:
                this.a_();
                break;
            case k:
                this.a7({
                    orderSn: this.orderSn,
                    activityNo: this.orderInfo.activityNo
                }).then(() => {
                    this.loadOrderInfo();
                });
                break;
            case P:
                (0, r.es)();
                break;
            case N:
                this.setData({
                    isShowLocalLifeCouponAppointmentPopup: true
                });
        }
    },
    handleConfirmLocalLifeCode: (0, r._)(function () {
        var that = this;
        var { orderSn: t } = that;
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
                            setTimeout(() => {
                                that.loadOrderInfo();
                            }, 500);
                        })
                        .catch(r.e);
                }
            }
        );
    }),
    handleRemoveOrder: (0, r._)(function () {
        var that = this;
        var { orderSn: t, orderInfo: a } = that;
        var { isFullRefund: i, latestRefundTime: s = 0, cancelStatus: o, shippingStatus: n } = a || {};
        var d = (0, r.am)() - s > 2592000000;
        if (o === r.ep.CANCELLED || n === r.d9.RECEIVED || !i || d) {
            return (0, r.f)(
                that.$showModal({
                    title: '确定删除订单？',
                    content: '确认后删除订单，我购买的订单不再展示',
                    confirmText: '确定',
                    cancelText: '取消',
                    isInPage: true
                }),
                function (a) {
                    if (a.confirm) {
                        that.$click({
                            page_el_sn: 5978092
                        });
                        return (0, r.f)(that._a3(t), function (t) {
                            if (t) {
                                that.$showToast({
                                    title: '删除成功'
                                });
                                setTimeout(() => {
                                    that.loadOrderInfo();
                                }, 500);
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
    showAfterSalesDetailOnFirstLoad(e) {
        if (!e && !this.hasShowAfterSalesDetailOnFirstLoad) {
            this.hasShowAfterSalesDetailOnFirstLoad = true;
            var { is_from_refund_notice: t } = this.$query;
            if (parseInt(t, 10)) {
                this.forwardOrderAfterSales();
            }
        }
    },
    updatePublicNumberGuide: (e) => ({
        showPublicNumberDialog: true,
        publicNumber: e
    }),
    showCustomerCode: (0, r._)(function () {
        var that = this;
        var { orderSn: t, customerCodeImg: a } = that;
        that.$click({
            page_el_sn: 5518804
        });
        var i = a;
        return (function () {
            if (!a) {
                return (0, r.f)(that._a0(t), function (t) {
                    if ((i = t)) {
                        that.setData({
                            customerCodeImg: i,
                            customerCodeVisible: true
                        });
                    }
                });
            }
            that.setData({
                customerCodeVisible: true
            });
        })();
    }),
    hideCustomerCode() {
        this.setData({
            customerCodeVisible: false
        });
    },
    handlePostRewardTipImpr() {
        this.$impr({
            page_el_sn: 8594224,
            extParams: {
                order_sn: this.orderSn
            }
        });
    },
    closePostRewardTip() {
        this.$click({
            page_el_sn: 8594224,
            extParams: {
                order_sn: this.orderSn
            }
        });
        this.setData({
            hidePostRewardTip: true
        });
    },
    handleTapShareOrder() {
        this.forwardShareOrder();
    },
    forwardShareOrder: (0, r.bM)(
        (0, r._)(function (e) {
            var that = this;
            if (void 0 === e) {
                e = r.em.ORDER_DETAIL_SHARE;
            }
            var { orderSn: a } = that;
            (0, r.O)({
                url: r.L.publishShareOrder,
                params: {
                    order_sn: a,
                    publish_share_channel: e
                }
            });
            that.$addNextShowCallback(() => {
                that.loadOrderInfo();
            });
            return (0, r.f)();
        })
    ),
    handleModifyAddress() {
        var { noShippingAddress: e, noShippingCities: t, addressId: a, orderInfo: i } = this;
        var { receiverName: s, receiverMobile: o, receiverAddressDetail: n, parentOrderSn: d } = i;
        0 !== (null == i ? void 0 : i.modifyShippingAddressRule)
            ? (r.J.cancel(126),
              this.$addNextShowCallback(() => {
                  var that = this;
                  r.J.listen(
                      126,
                      (0, r._)(function (t) {
                          r.J.cancel(126);
                          return (0, r.f)((0, f.l)(t), function (t) {
                              var { province: a, city: i, district: l, addressId: c, name: h, mobile: u, cityId: f, districtId: p, provinceId: m, address: g } = t || {};
                              if (c) {
                                  if (n !== g || o !== u || s !== h) {
                                      return (0, r.f)(
                                          that.$showModal({
                                              title: '确定要申请修改地址吗？',
                                              content: '审核结果将在团长聊天中通知您，有问题请及时联系团长处理',
                                              cancelText: '取消',
                                              confirmText: '确定'
                                          }),
                                          function (t) {
                                              if (null == t ? void 0 : t.confirm) {
                                                  that.$baseRequest({
                                                      url: '/api/ktt_order/customer/modify/apply_modify_address',
                                                      data: {
                                                          parent_order_sn: d,
                                                          receiver_name: h,
                                                          receiver_mobile: u,
                                                          receiver_address_province_id: m,
                                                          receiver_address_province: a,
                                                          receiver_address_city_id: f,
                                                          receiver_address_city: i,
                                                          receiver_address_district_id: p,
                                                          receiver_address_district: l,
                                                          receiver_address_detail: g
                                                      }
                                                  })
                                                      .then(() => {
                                                          that.$showToast({
                                                              title: '已申请'
                                                          });
                                                          that.setData({
                                                              addressId: c
                                                          });
                                                          setTimeout(() => {
                                                              that.loadOrderInfo();
                                                          }, 500);
                                                      })
                                                      .catch(r.e);
                                              }
                                          }
                                      );
                                  }
                              } else {
                                  that.$showToast({
                                      title: '请重新选择~'
                                  });
                              }
                          });
                      })
                  );
              }),
              r.J.cancel(149),
              r.J.trigger(149, {
                  noShippingAddress: e,
                  noShippingCities: t
              }),
              (0, r.O)({
                  url: r.L.address,
                  params: {
                      choosed_id: a || '',
                      need_check_no_shipping: 1,
                      is_from_modify: 1
                  }
              }))
            : this.$showToast({
                  title: '团长不支持团员改地址，如需修改请联系团长'
              });
    },
    changeModifyOrderAddressPanel() {
        this.setData({
            showModifyOrderAddressPanel: !this.showModifyOrderAddressPanel
        });
    },
    queryassistOrderFreeData: (0, r._)(function () {
        var that = this;
        var {
            orderInfo: { parentOrderSn: t }
        } = that;
        return (0, r.f)(
            that
                .$baseRequest({
                    url: '/api/ktt_gameplay/assist_order_free/cus/entrance_check/start_mission',
                    $c: true,
                    $e: true,
                    data: {
                        parent_order_sn: t
                    }
                })
                .catch(r.e),
            function (r) {
                if (null == r ? void 0 : r.result) {
                    var { hasEntrance: a, assistOrderFreeSn: i, missionSn: s, receivedReward: o, activityEnd: n, hasAssistOnGoing: d } = r.result;
                    that.setData({
                        assistOrderFreeContent: {
                            hasEntrance: a,
                            assistOrderFreeSn: i,
                            missionSn: s,
                            receivedReward: o,
                            activityEnd: n,
                            parentOrderSn: t,
                            hasAssistOnGoing: d
                        }
                    });
                }
            }
        );
    }),
    handleAssistOrderImpr() {
        var {
            orderInfo: { parentOrderSn: e }
        } = this;
        this.$impr({
            page_el_sn: 9667017,
            extParams: {
                parent_order_sn: e
            }
        });
    },
    onAssistOrderFree() {
        var {
            assistOrderFreeContent: e,
            orderInfo: { parentOrderSn: t }
        } = this;
        this.$click({
            page_el_sn: 9667017,
            extParams: {
                parent_order_sn: t
            }
        });
        var { assistOrderFreeSn: a, missionSn: i } = e || {};
        this.$addNextShowCallback(() => {
            this.queryassistOrderFreeData();
        });
        (0, r.O)({
            url: r.L.luckyOrderToC,
            params: {
                order_free_mission_sn: i,
                parent_order_sn: t,
                assist_order_free_sn: a,
                is_need_start: 1
            }
        });
    },
    uploadPayment(e) {
        var { orderSn: t } = this;
        return this.$baseRequest({
            url: '/api/ktt_order/customer/modify/acg/upload_payment',
            data: {
                parent_order_sn: t,
                img_list: e
            }
        }).then(() => {
            this.setData({
                acgPaymentImageList: e.map((e) => ({
                    url: e
                })),
                showCertificatePanel: false
            });
        });
    },
    _handleDeleteThumbnail: (0, r._)(function (e) {
        var that = this;
        var { acgPaymentImageList: a = [], orderInfo: i } = that;
        return (0, r.f)(
            that.$showModal({
                title: '确定删除图片吗?',
                content: '操作不可撤销，请谨慎操作'
            }),
            function (r) {
                if (r.confirm) {
                    that.$showLoading();
                    that.uploadPayment(a.map((e) => e.url).filter((t) => t !== e))
                        .then(() => {
                            that.$hideLoading();
                            that.$showToast({
                                title: '已删除'
                            });
                            if (i.acgPaymentDetailList) {
                                that.setData({
                                    'orderInfo.acgPaymentDetailList': i.acgPaymentDetailList.filter((t) => t.url !== e)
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
        var { target: t } = (0, r.g)(e);
        this._handleDeleteThumbnail(t.url);
    },
    deleteThumbnail(e) {
        var { index: t } = (0, r.g)(e);
        this._handleDeleteThumbnail(this.acgPaymentImageList[t].url);
    },
    chooseImg: (0, r._)(function () {
        var { acgPaymentImageList: e } = this;
        var t = 30 - e.length;
        return t <= 0
            ? []
            : (0, r.f)(
                  (0, r.as)({
                      count: t,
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
        var { acgPaymentImageList: t } = this;
        var { index: a } = (0, r.g)(e);
        r.w.previewImage({
            current: t[a].url,
            urls: t.map((e) => e.url)
        });
    },
    addThumbnail: (0, r._)(function () {
        var that = this;
        return (0, r.f)(that.chooseImg().catch(r.e), function (t) {
            if (!((t = t || []).length <= 0)) {
                var a = [];
                that.$showLoading({
                    mask: true
                });
                var i = [];
                return (0, r.n)(
                    (0, r.fv)(t.entries(), function (e) {
                        var [t, s] = e;
                        return (0, r.f)(
                            (0, r.at)({
                                filePath: s
                            }).catch(r.e),
                            function (e) {
                                var { originUrl: r } = e || {};
                                r
                                    ? a.push({
                                          url: r
                                      })
                                    : i.push(t);
                            }
                        );
                    }),
                    function () {
                        if (i.length > 0) {
                            var t = i.reduce((e, t) => (e ? e + '、' + (t + 1) : t + 1), '');
                            that.$showToast({
                                title: '第' + t + '张图片存在违规信息，请重新上传',
                                duration: 2000
                            });
                        }
                        a = a.filter((e) => e.url);
                        var { acgPaymentImageList: s } = that;
                        var o = [...s, ...a];
                        return (0, r.f)(that.uploadPayment(o.map((e) => e.url)).catch(r.e), function () {
                            that.$hideLoading();
                        });
                    }
                );
            }
        });
    }),
    clickPaymentTipsBtn() {
        (0, r.O)({
            url: r.L.acgPaymentTips
        });
    },
    handleTapScheduling() {
        var { orderInfo: e } = this;
        var { activityNo: t } = e;
        (0, r.O)({
            url: r.L.acgActivitySchedule,
            params: {
                collection_activity_no: t
            }
        });
    },
    queryFansCard: (0, r._)(function () {
        var that = this;
        var { orderInfo: t, collectionActivityNo: a } = that;
        if ((0, r.k)(t, 'subActivityType') === r.S.ACG_GOODS && a) {
            return (0, r.f)(
                that
                    .$baseRequest({
                        url: '/api/ktt_group/activity_query/image_text',
                        $c: true,
                        data: {
                            activity_no: a,
                            filter_fans_card: false,
                            type_list: [n.M.FANS_CARD]
                        }
                    })
                    .catch(r.e),
                function (t) {
                    var { result: r } = t || {};
                    that.$hideLoading();
                    if (r) {
                        var { imageTextVos: a } = r;
                        var i = (a || []).filter((e) => e.type === n.M.FANS_CARD);
                        that.setData({
                            fansCardList: i
                        });
                    }
                }
            );
        }
    }),
    handleFansCard() {
        var { fansCardList: e } = this;
        1 === e.length
            ? this.previewFansCard()
            : this.setData({
                  showFansCardPanel: true
              });
    },
    previewFansCard(e) {
        var { index: t = 0 } = (0, r.g)(e);
        var { fansCardList: a } = this;
        var i = a.map((e) => (null == e ? void 0 : e.fansCard.cardUrl));
        uni.previewImage({
            current: i[t],
            urls: i
        });
    },
    closeFansCardPanel() {
        this.setData({
            showFansCardPanel: false
        });
    },
    updatePageInfo() {
        setTimeout(() => {
            this.loadOrderInfo();
        }, 500);
    },
    handleAcgNicknameDialog() {
        this.setData({
            showOrderNicknameDialog: !this.showOrderNicknameDialog
        });
    },
    modifyAcgNickname(e) {
        var { nickname: t } = (0, r.g)(e);
        this.setData({
            showOrderNicknameDialog: false,
            'orderInfo.acgExclusiveNickName': t
        });
    },
    switchOperationLogPanel() {
        this.setData({
            showOperationLogPanel: !this.showOperationLogPanel
        });
    },
    queryOperationLog: (0, r._)(function () {
        var that = this;
        var t = (0, r.k)(that, 'orderInfo.parentOrderSn');
        return (0, r.f)(
            that
                .$baseRequest({
                    url: '/api/order_remark/user/query_operate_log',
                    method: 'GET',
                    $c: true,
                    $s: true,
                    data: {
                        parentOrderSn: t,
                        pageNo: that.pageNumber,
                        pageSize: 10
                    }
                })
                .catch(r.e),
            function (t) {
                var a = (0, r.k)(t, 'result.total') || 0;
                that.setData({
                    hasOperationLogEntry: a > 0
                });
            }
        );
    }),
    handleShowVirtualPhone() {
        this.setData({
            showVirtualPhoneDialog: !this.showVirtualPhoneDialog
        });
    }
});
</script>
<style>
page {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    width: 100%;
}
.tt {
    flex-grow: 1;
    min-height: 400rpx;
    position: relative;
}
page {
    background-color: #f5f5f5;
}
.g6i {
    position: fixed;
    z-index: 99;
}
.g6i,
.g6j {
    width: 100%;
}
.g6j {
    opacity: 0;
}
.be0 {
    background: #fff9e4;
}
.g6k {
    background: #fff;
    padding: 16rpx 24rpx;
}
.g6k .g6l {
    display: block;
    height: 100rpx;
    width: 702rpx;
}
.g6k .g6m {
    align-items: center;
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    height: 58rpx;
    line-height: 1;
    width: 702rpx;
}
.g6k .g6m .g6n {
    height: 38rpx;
    width: 34rpx;
}
.g6k .g6m .g6o {
    color: #151516;
    flex-grow: 1;
    margin-left: 8rpx;
}
.g6k .g6m .g6o,
.g6k .g6m .g6p {
    padding-top: 2rpx;
}
.g6k .g6m .g6q {
    height: 26rpx;
    margin-left: 4rpx;
    width: 20rpx;
}
.bf4 {
    background-color: #f5f5f5;
    height: 16rpx;
    width: 100vw;
}
.g6r {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    width: 100%;
}
.btk {
    background-color: #fff;
    padding: 32rpx;
}
.aqf {
    border: 2rpx solid var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    height: 60rpx;
    line-height: 60rpx;
    margin-top: 48rpx;
    text-align: center;
    width: 176rpx;
}
.ha {
    background-color: #fff;
    bottom: 0;
    left: 0;
    position: fixed;
    right: 0;
    z-index: 20;
}
.ha .cy6 {
    box-shadow: inset 0 1px 0 0 rgba(0, 0, 0, 0.03);
    height: 92rpx;
    padding: 16rpx 32rpx;
}
.ha .cy6 .am_ {
    align-items: center;
    display: flex;
    justify-content: flex-end;
    position: relative;
}
.ha .cy6 .am_ .og {
    background-color: #fff;
    border-radius: 8rpx;
    color: #636466;
    font-size: 28rpx;
    height: auto;
    padding: 0 16rpx;
    position: relative;
    width: 188rpx;
    z-index: 10;
}
.ha .cy6 .am_ .og .oh {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 78rpx;
    justify-content: center;
}
.ha .cy6 .am_ .og .oh:last-child {
    border-bottom: none;
}
.ha .cy6 .am_ .am- {
    flex-grow: 1;
    font-size: 28rpx;
    line-height: 1;
    max-width: 136rpx;
    position: relative;
    text-align: center;
}
.ha .cy6 .am_ .ana {
    align-items: center;
    display: flex;
    flex-shrink: 0;
    justify-content: flex-end;
}
.ha .cy6 .bm1 {
    border: 2rpx solid rgba(0, 0, 0, 0.16);
    border-radius: 6rpx;
    box-sizing: border-box;
    color: #151516;
    flex-shrink: 0;
    font-size: 28rpx;
    position: relative;
}
.ha .cy6 .bm1:not(:first-child) {
    margin-left: 16rpx;
}
.ha .cy6 .bm1.__green {
    background-color: var(--theme-color-green, #07c160);
    border: none;
    color: #fff;
}
.ha .cy6 .bm1.__red {
    border: 2rpx solid #e04848;
    color: #e04848;
}
.ha .cy6 .bm1 .a1u {
    align-items: center;
    display: flex;
    height: 60rpx;
    justify-content: center;
    padding: 0 24rpx;
}
.ha .cy6 .bm1 .anb {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/cc99.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    margin-right: 8rpx;
    width: 28rpx;
}
.ha .cy6 .bm1 .anc {
    position: absolute;
    right: 0;
    top: -54rpx;
}
.ha .cy6 .bm1 .anc .and {
    align-items: center;
    background-color: #ff6722;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    height: 40rpx;
    line-height: 1;
    padding: 0 8rpx;
    white-space: nowrap;
}
.ha .cy6 .bm1 .anc .bq {
    margin-left: 4rpx;
    position: relative;
}
.ha .cy6 .bm1 .anc .bq:after {
    bottom: -8rpx;
    content: '';
    left: -16rpx;
    position: absolute;
    right: -8rpx;
    top: -8rpx;
}
.ha .cy6 .bm1 .anc .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/735d.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 28rpx;
    width: 28rpx;
}
.ha .cy6 .bm1 .ane {
    border-left: 8rpx solid transparent;
    border-right: 8rpx solid transparent;
    border-top: 6rpx solid #ff6722;
    height: 0;
    left: 50%;
    position: absolute;
    top: -16rpx;
    transform: translateX(-50%);
    width: 0;
}
.of {
    bottom: 62rpx;
    left: -20rpx;
}
.g6s {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    height: 700rpx;
    justify-content: center;
    overflow: hidden;
    width: 622rpx;
}
.g6s .e_ {
    height: 390prx;
    width: 390prx;
}
.btn {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    flex: 1;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: normal;
    text-align: center;
    width: 100%;
}
.btn::after {
    display: none;
}
.axh {
    margin-bottom: 24rpx;
}
.ank {
    align-items: center;
    display: flex;
    flex-direction: column;
}
.ank .anl {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
}
.ank .anl text {
    color: #ff6722;
}
.ank .anm {
    align-items: center;
    background: #f7f7f7;
    border-radius: 8rpx;
    display: flex;
    margin-top: 32rpx;
    padding: 12rpx;
    width: 100%;
}
.ank .anm .ann {
    border-radius: 8rpx;
    height: 128rpx;
    width: 128rpx;
}
.ank .anm .ano {
    margin-left: 16rpx;
    text-align: left;
}
.ank .anm .ano .anp {
    color: #151516;
    font-size: 28rpx;
    line-height: 44rpx;
    max-width: 344rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ank .anm .ano .anq {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 4rpx;
}
.ank .anm .ano .anr {
    color: #ff6722;
    font-family: ktt-number;
    font-size: 32rpx;
    line-height: 1;
    margin-top: 20rpx;
}
.g6u {
    background-color: #fff;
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
.g6u .g6w .azm {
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
.g61 {
    background: #fff;
}
.g61 .g62 {
    max-height: 68vh;
    min-height: 466rpx;
    padding: 24rpx 0;
}
.g61 .g62 .dxt {
    align-items: center;
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    height: 120rpx;
    margin: 16rpx auto 0;
    padding: 0 24rpx;
    width: 686rpx;
}
.g61 .g62 .dxt:first-child {
    margin-top: 0;
}
.g61 .g62 .dxt .m1 {
    border-radius: 8rpx;
    height: 80rpx;
    width: 80rpx;
}
.g61 .g62 .dxt .eot {
    flex-grow: 1;
    margin-left: 16rpx;
}
.g61 .g62 .dxt .eot .bkt {
    color: #151516;
    font-size: 30rpx;
}
.g61 .g62 .dxt .eot .bkt,
.g61 .g62 .dxt .eot .eou {
    line-height: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 374rpx;
}
.g61 .g62 .dxt .eot .eou {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-top: 16rpx;
}
.g61 .g62 .dxt .a1a {
    border: 2rpx solid rgba(7, 193, 96, 0.4);
    border-radius: 8rpx;
    color: var(--theme-color-green, #07c160);
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    line-height: 1;
    width: 144rpx;
}
.g61 .g62 .dxt .a1a,
.g63 {
    align-items: center;
    display: flex;
}
.g63 {
    background: #fff;
    height: 90rpx;
    justify-content: space-between;
    padding-left: 32rpx;
    padding-right: 32rpx;
    width: 750rpx;
}
.g63 .t {
    color: #151516;
    font-size: 32rpx;
    font-weight: 600;
    line-height: 32rpx;
}
.g63 .bq_ {
    color: #9c9c9c;
    display: flex;
    font-size: 26rpx;
}
.g63 .bq_ .ft5 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4249.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 6rpx;
    width: 18rpx;
}
.g64 {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    display: flex;
    flex-direction: column;
    padding: 40rpx 0;
    width: 580rpx;
}
.g64 .g65 {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
}
.g64 .g66 {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    margin-top: 16rpx;
    text-align: center;
    width: 500rpx;
}
.g64 .g67 {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 1;
    margin-top: 40rpx;
    width: 500rpx;
}
</style>
