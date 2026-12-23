<template>
    <view>
        <v class="gfy">
            <v class="aml" v-if="!customHeader">
                <v class="amm">{{ item.expressName }}订单</v>
                <block v-if="showLogisticInfo">
                    <v @tap.native="od" class="amn" v-if="item.orderLogistics && item.orderLogistics.length">
                        查看物流
                        <g externalClass="ev" mode="aspectFit" src="https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png"></g>
                    </v>
                    <v class="h-h" v-else-if="hasShippingPromise">
                        <v class="dx1" v-if="isPromiseTimeout">
                            <g externalClass="ayf" mode="aspectFit" src="https://promotion.pddpic.com/promo/ktt/wx/e823.png.slim.png"></g>
                            承诺时间内未发货
                        </v>
                        <v class="dx1" v-else-if="promiseDeadLine">{{ promiseDeadLine }}</v>
                        <v class="dx1" v-else>
                            距离承诺时间内发货还有
                            <cx @end="oa" :endTime="shippingPromise.deadLine" externalClass="h-2" timeWrapperClass="promise-time-wrapper"></cx>
                        </v>
                    </v>
                </block>
            </v>
            <v class="order-logistics-container" v-if="showLogisticInfo && (item.isLogistics || item.isLocalExpress)">
                <v @tap.native.stop.prevent="showProductCodeInputDialog" class="h-i" v-if="item.droneOrderUploadSnStatus === DRONE_ORDER_STATUS.WAIT">
                    <g externalClass="h8w" mode="aspectFit" src="https://promotion.pddpic.com/promo/ktt/wx/00a9.png.slim.png"></g>
                    <v>上传识别码</v>
                </v>
                <v class="h-i h-j" v-else-if="item.droneOrderUploadSnStatus === DRONE_ORDER_STATUS.HAS">
                    <g externalClass="h8w" mode="aspectFit" src="https://promotion.pddpic.com/promo/ktt/wx/0fdace.png.slim.png"></g>
                    <v>已上传识别码</v>
                </v>
                <v class="h-k">
                    <v class="h-l" v-for="(logisticsItem, logisticsIndex) in item.orderLogistics" :key="logisticsIndex">
                        <v class="d_a" v-if="logisticsItem.shippingNo">
                            <v class="j2">
                                <text>{{ logisticsItem.shippingCompany || '无配送方' }}：</text>
                                <text class="zi">{{ logisticsItem.shippingNo }}</text>
                            </v>
                            <v class="am2"></v>
                            <g
                                @tap.native.stop.prevent="ek($event, { logisticsIndex })"
                                :data-logistics-index="logisticsIndex"
                                externalClass="ap2"
                                mode="aspectFit"
                                src="https://promotion.pddpic.com/promo/ktt/wx/c314.png.slim.png"
                            ></g>
                        </v>

                        <v class="h-m" v-if="item.showExpressTraceConfigOn">
                            <text>【{{ logisticsItem.showTrace ? logisticsItem.traceStatusName : '已发货' }}】</text>
                            <text>{{ logisticsItem.description || '暂无物流信息' }}</text>
                        </v>
                    </v>
                    <v @tap.native.stop.prevent="oc" :class="'h-n ' + (!item.orderLogistics.length && customHeader ? 'h-o' : '')" v-if="item.orderLogistics.length < 25">
                        <g externalClass="ax3" mode="aspectFit" src="https://promotion.pddpic.com/promo/ktt/wx/00a9.png.slim.png"></g>
                        <text v-if="item.orderLogistics.length">继续添加物流信息</text>
                        <text v-else>添加物流信息</text>
                    </v>
                </v>
            </v>
            <v
                class="fse gr6"
                v-if="
                    item.receiverName ||
                    item.receiverMobile ||
                    (showReceiveAddress && item.receiveAddress) ||
                    util.getDisplayCustomList(item.customList, CUSTOM_TYPE, showReceiveAddress).length > 0
                "
            >
                <v class="d29">
                    <v :class="'ze __has_' + util.getCustomAddressOperateNum(showPrivateBtn && hasPrivateData, canCopyAddress, canEditAddressInfo) + '_btn'">
                        <g externalClass="h-p" mode="aspectFit" src="https://promotion.pddpic.com/promo/ktt/wx/414e.png.slim.png"></g>
                        <v class="dy gf8" v-if="item.receiverName || item.receiverMobile">
                            <text class="j" v-if="item.receiverName">{{ item.receiverName }}</text>
                            <text
                                @tap="parseEventDynamicCode($event, canCallPhone && item.isRealReceiveInfo ? 'call' : '')"
                                class="a6_"
                                :data-phone="item.receiverMobile"
                                v-if="item.receiverMobile"
                            >
                                {{ item.receiverMobile }}
                            </text>
                            <text class="h64" v-if="item.customModifyAddress.applyModifyAddressSuccessTime && item.customModifyAddress.applyModifyAddressStatus !== 0">已修改</text>
                            <g
                                @tap.native="call($event, { phone: item.receiverMobile })"
                                :data-phone="item.receiverMobile"
                                externalClass="ak_"
                                mode="aspectFit"
                                src="https://promotion.pddpic.com/promo/ktt/wx/154b.png.slim.png"
                                v-if="item.receiverMobile && canCallPhone && item.isRealReceiveInfo"
                            ></g>
                        </v>
                        <v class="h-q" v-if="showVirtualMobileStatus">
                            <v @tap.native="showApplyVirtualMobileDialog" class="g7o fh4" v-if="item.virtualMobileStatus === VIRTUAL_MOBILE_STATUS.VALID">
                                <text>虚拟号生效中</text>
                                <g externalClass="h-r" mode="aspectFit" src="https://promotion.pddpic.com/promo/ktt/mht/fa494c.png.slim.png"></g>
                            </v>
                            <v @tap.native="showApplyVirtualMobileDialog" class="g7o xm" v-else>
                                <text>虚拟号已失效</text>
                                <g externalClass="h-r" mode="aspectFit" src="https://promotion.pddpic.com/promo/ktt/mht/894ac3.png.slim.png"></g>
                            </v>
                        </v>
                        <block v-if="showReceiveAddress">
                            <v class="gf8" v-if="item.receiveAddress">{{ item.receiveAddress }}</v>
                            <v class="h-s gf8" v-if="item.invalidAddress">
                                <v @tap.native.stop.prevent="oj" class="h-t">
                                    疑似异常地址
                                    <g externalClass="h-u" mode="aspectFit" src="https://promotion.pddpic.com/promo/ktt/wx/c49b.png.slim.png"></g>
                                </v>
                                <bq arrowClass="oe" @close="ok" popoverClass="afj" v-if="showIllegalityExplain">
                                    <v @tap.native.stop.prevent="doNothing" class="h-3">检测到当前地址疑似异常地址，请核实!</v>
                                </bq>
                            </v>
                        </block>
                        <v @tap.native.stop.prevent="showModifyAddressPanel" class="h-e" v-if="item.customModifyAddress.applyModifyAddressStatus === 0">
                            团员申请修改收货地址，请及时审核
                            <g externalClass="h-f" mode="aspectFit" src="https://promotion.pddpic.com/promo/ktt/wx/9c4d.png.slim.png"></g>
                        </v>
                        <v
                            :class="'d24 gf8 ' + (customItem.type === CUSTOM_TYPE.PHONE ? 'h-v' : '')"
                            v-if="!signUpOrderUtil.checkIsSignUpCustomItem(customItem, CUSTOM_TYPE)"
                            v-for="(customItem, index) in util.getDisplayCustomList(item.customList, CUSTOM_TYPE, showReceiveAddress)"
                            :key="index"
                        >
                            <g
                                externalClass="el4 gf9"
                                mode="aspectFit"
                                src="https://promotion.pddpic.com/promo/ktt/wx/5d49.png.slim.png"
                                v-if="customItem.type === CUSTOM_TYPE.PICTURE"
                            ></g>

                            <text class="fsi">{{ customItem.name }}:</text>

                            <block v-if="customItem.type === CUSTOM_TYPE.PICTURE && customItem.attachmentList.length > 0">
                                <text @tap="oe" class="fsj" :data-attachment-list="customItem.attachmentList">{{ customItem.attachmentList.length }}张</text>
                                <g externalClass="ev" mode="aspectFit" src="https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png"></g>
                            </block>

                            <text
                                @tap="parseEventDynamicCode($event, customItem.type === CUSTOM_TYPE.PHONE && item.isRealReceiveInfo && canCallPhone ? 'call' : '')"
                                class="fsj"
                                v-else
                            >
                                {{ customItem.value }}
                            </text>

                            <g
                                @tap.native="call($event, { phone: customItem.value })"
                                :data-phone="customItem.value"
                                externalClass="ak_"
                                mode="aspectFit"
                                src="https://promotion.pddpic.com/promo/ktt/wx/154b.png.slim.png"
                                v-if="customItem.type === CUSTOM_TYPE.PHONE && item.isRealReceiveInfo && canCallPhone"
                            ></g>
                        </v>
                    </v>
                    <v class="aj1" v-if="(showPrivateBtn && hasPrivateData) || canCopyAddress || canEditAddressInfo">
                        <v class="am2"></v>
                        <v class="ehx">
                            <g
                                @tap.native="toggleRealReceiveInfo"
                                class="h-g"
                                externalClass="aj2"
                                mode="aspectFit"
                                :src="
                                    item.isRealReceiveInfo
                                        ? 'https://promotion.pddpic.com/promo/ktt/wx/5347.png.slim.png'
                                        : 'https://promotion.pddpic.com/promo/ktt/wx/9c28.png.slim.png'
                                "
                                v-if="showPrivateBtn && hasPrivateData"
                            ></g>
                            <g
                                @tap.native="of"
                                class="h-g"
                                externalClass="aj4"
                                mode="aspectFit"
                                src="https://promotion.pddpic.com/promo/ktt/wx/7f47.png.slim.png"
                                v-if="canCopyAddress"
                            ></g>
                            <g
                                @tap.native="em"
                                class="h-g"
                                externalClass="zj"
                                mode="aspectFit"
                                src="https://promotion.pddpic.com/promo/ktt/wx/c314.png.slim.png"
                                v-if="canEditAddressInfo"
                            ></g>
                        </v>
                    </v>
                </v>
            </v>
            <v class="h-w gr6" v-if="signUpOrderUtil.checkHasSignUpCustomItem(item.customList, CUSTOM_TYPE)">
                <v class="h-x">
                    <g externalClass="h8n" mode="aspectFit" src="https://promotion.pddpic.com/promo/ktt/wx/4942.png.slim.png"></g>
                    <v class="d24">
                        <v class="h8o" v-for="(customItem, index) in item.customList" :key="index">
                            <block v-if="signUpOrderUtil.checkIsSignUpCustomItem(customItem, CUSTOM_TYPE)">
                                <v class="boe">{{ customItem.name }}：</v>
                                <v class="ftb">{{ customItem.value }}</v>
                            </block>
                        </v>
                    </v>
                </v>
            </v>
            <v class="c0i gr6" v-if="item.selfPickSiteNo">
                <v class="h-y">
                    <g externalClass="h2p" mode="aspectFit" src="https://promotion.pddpic.com/promo/ktt/wx/574b.png.slim.png"></g>
                    <v class="h-z">
                        <v class="bt-">
                            <v class="cxx">{{ item.selfPickUpSiteName }}</v>
                            <block v-if="canEditMentionAddress">
                                <v class="am2"></v>
                                <g @tap.native="oh" externalClass="zj" mode="aspectFit" src="https://promotion.pddpic.com/promo/ktt/wx/c314.png.slim.png"></g>
                            </block>
                        </v>
                        <v class="ze" v-if="showMentionDetail">
                            <v class="zd">{{ item.selfPickUpAddress }}</v>
                            <v class="dy" v-if="item.selfPickUpContactMobile || item.selfPickUpContactName">
                                <text class="j" v-if="item.selfPickUpContactName">{{ item.selfPickUpContactName }}</text>
                                <text
                                    @tap="parseEventDynamicCode($event, canCallMentionPhone ? 'call' : '')"
                                    class="a6_"
                                    :data-phone="item.selfPickUpContactMobile"
                                    v-if="item.selfPickUpContactMobile"
                                >
                                    {{ item.selfPickUpContactMobile }}
                                </text>
                                <g
                                    @tap.native="call($event, { phone: item.selfPickUpContactMobile })"
                                    :data-phone="item.selfPickUpContactMobile"
                                    externalClass="ak_"
                                    mode="aspectFit"
                                    src="https://promotion.pddpic.com/promo/ktt/wx/154b.png.slim.png"
                                    v-if="item.selfPickUpContactMobile && canCallMentionPhone"
                                ></g>
                            </v>
                            <v class="amw" v-if="item.selfPickImageList.length > 0">
                                <g
                                    lazyLoad
                                    @tap.native.stop.prevent="previewMentionCover($event, { urlIndex: index, urlList: item.selfPickImageList })"
                                    :data-url-index="index"
                                    :data-url-list="item.selfPickImageList"
                                    externalClass="amx"
                                    mode="aspectFill"
                                    :resizeWidth="144"
                                    :src="imageItem"
                                    v-for="(imageItem, index) in item.selfPickImageList"
                                    :key="index"
                                ></g>
                            </v>
                        </v>
                    </v>
                </v>
            </v>
            <v class="h13 gr6" v-if="item.acgExclusiveNickName">
                <g externalClass="h8p" mode="aspectFit" src="https://promotion.pddpic.com/promo/ktt/wx/3f3d.png.slim.png"></g>
                <v class="amy">
                    <v class="customer-remark fsm">
                        <v class="am0">
                            <text class="h-0">团内昵称：</text>
                            <text>{{ item.acgExclusiveNickName }}</text>
                        </v>
                    </v>
                </v>
            </v>
            <c6
                :appointmentTime="item.appointmentTime"
                :appointmentType="appointmentType"
                @update="updateItem"
                :nickName="item.nickName"
                :parentOrderSn="item.parentOrderSn"
                v-if="appointmentType !== LOCAL_LIFE_COUPON_APPOINTMENT_TYPE.LOCAL_SCAN"
            ></c6>
            <v class="h13 gr6">
                <g externalClass="ezw" mode="aspectFit" src="https://promotion.pddpic.com/promo/ktt/wx/4546.png.slim.png"></g>
                <v class="amy">
                    <v class="customer-remark fsm" v-if="item.buyerMemo">
                        <v class="am0">
                            <text class="h-0">团员备注：</text>
                            <text class="ezy">{{ item.buyerMemo }}</text>
                        </v>
                        <block v-if="canCopyRemark">
                            <v class="am2"></v>
                            <g @tap.native="oi" externalClass="aj4" mode="aspectFit" src="https://promotion.pddpic.com/promo/ktt/wx/7f47.png.slim.png"></g>
                        </block>
                    </v>
                    <v @tap.native="parseEventDynamicCode($event, canEditRemark ? 'showRemarkDialog' : '')" class="owner-remark fsm" :data-is-private="false">
                        <v class="am0">
                            <text class="h-0">团长备注：</text>
                            <text :class="item.businessNote ? 'ezy' : ''">{{ item.businessNote || '暂无' }}</text>
                            <c_ :businessRemarkMediaList="item.businessRemarkMediaList"></c_>
                        </v>
                        <block v-if="canEditRemark">
                            <v class="am2"></v>
                            <g externalClass="zj" mode="aspectFit" src="https://promotion.pddpic.com/promo/ktt/wx/c314.png.slim.png"></g>
                        </block>
                    </v>
                    <v
                        data-is-private
                        @tap.native="parseEventDynamicCode($event, canEditRemark ? 'showRemarkDialog' : '')"
                        class="fsm"
                        v-if="item.secretRemark && showSecretRemark"
                    >
                        <v class="am0">
                            <text class="h-0">团长私密备注：</text>
                            <text :class="item.secretRemark ? 'ezy' : ''">{{ item.secretRemark }}</text>
                        </v>
                        <block v-if="canEditRemark">
                            <v class="am2"></v>
                            <g externalClass="zj" mode="aspectFit" src="https://promotion.pddpic.com/promo/ktt/wx/c314.png.slim.png"></g>
                        </block>
                    </v>
                    <v class="fsm" v-if="item.purchaseCancelRemark && showPurchaseCancelRemark">
                        <v class="am0">
                            <text class="h-0">采购关闭记录：</text>
                            <text class="h-1">{{ item.purchaseCancelRemark }}</text>
                        </v>
                        <block v-if="canCopyRemark">
                            <v class="am2"></v>
                            <g @tap.native="og" externalClass="aj4" mode="aspectFit" src="https://promotion.pddpic.com/promo/ktt/wx/7f47.png.slim.png"></g>
                        </block>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import c6 from '../../../../ch/b/b';
import cx from '../../../../0/a';
import g from '../../../../bz/d';
import bq from '../../../../c6/a';
import j from '../../../../b6/b';
import c_ from '../../../../s/a';
import __wtu_imp_a from '../../../../bv/e';
var e = require('../../../../../@babel/runtime/w');
var t = require('../../../../../c');
var i = {
    ktt_complex_order_list: 10001,
    ktt_order_manage: 10002,
    ktt_order_manger_search: 10003,
    order_details_page: 10004,
    ktt_member_order_list: 10005,
    ktt_order_scan_confirm: 10006,
    ktt_after_sales_list: 10007,
    ktt_all_order_manage: 10008,
    ktt_un_appointment_order_list: 10009
};
(0, t.p)({
    options: {
        multipleSlots: true
    },
    p: {
        item: [
            3,
            {},
            function () {
                this.update();
            }
        ],
        showLogisticInfo: [2, false],
        canCallPhone: [2, false],
        showReceiveAddress: [2, false],
        showPrivateBtn: [2, false],
        canCopyAddress: [2, false],
        canEditAddressInfo: [2, false],
        showMentionDetail: [2, false],
        canCallMentionPhone: [2, false],
        canEditMentionAddress: [2, false],
        canEditRemark: [2, false],
        canCopyRemark: [2, false],
        showSecretRemark: [2, false],
        showPurchaseCancelRemark: [2, false],
        customHeader: [2, false],
        trackingData: [3, {}],
        appointmentType: [0, t.df.ORDER_B]
    },
    d: {
        CUSTOM_TYPE: t.bF,
        isPromiseTimeout: false,
        hasPrivateData: false,
        hasShippingPromise: false,
        shippingPromise: null,
        LOCAL_LIFE_COUPON_APPOINTMENT_TYPE: t.df,
        VIRTUAL_MOBILE_STATUS: t.dg,
        showVirtualMobileStatus: false,
        DRONE_ORDER_STATUS: t.dh
    },
    realLoading: false,
    hasAttached: false,
    lifetimes: {
        attached() {
            this.ek = (0, t.t)(this.ek);
            this.oc = (0, t.t)(this.oc);
            this.hasAttached = true;
            this.update();
            this.om();
        }
    },
    m: {
        oa() {
            this.s({
                isPromiseTimeout: true
            });
        },
        update() {
            if (this.hasAttached) {
                var e = Object.assign(this.ob(), this.ol());
                (0, t.d2)(e, this) || this.s(e);
            }
        },
        ob() {
            var { item: e } = this;
            if (e.shippingStatus || !e.isLogistics) {
                return {};
            }
            var i = ((0, t.k)(e, 'servicePromise.promiseTagList') || []).find((e) => e.key === t.di.DELIVERY_TIME);
            return i
                ? {
                      hasShippingPromise: true,
                      isPromiseTimeout: i.deadLine < Date.now(),
                      shippingPromise: i,
                      promiseDeadLine: i.deadLine > Date.now() + 259200000 ? '承诺在' + t.N.formatTime(i.deadLine, 'YYYY/MM/dd hh:mm') + '前发货' : ''
                  }
                : {
                      hasShippingPromise: false
                  };
        },
        ek(e) {
            var { logisticsIndex: i } = (0, t.g)(e);
            var { trackingData: a } = this;
            if (a.updateExpressBtn) {
                this.$click({
                    page_el_sn: a.updateExpressBtn
                });
            }
            this.t('updateLogistics', {
                logisticsIndex: i
            });
        },
        oc() {
            var { trackingData: e } = this;
            if (e.addExpressBtn) {
                this.$click({
                    page_el_sn: e.addExpressBtn
                });
            }
            this.t('updateLogistics', {});
        },
        od() {
            this.t('viewExpress');
        },
        call(e) {
            var { phone: t } = e.target.dataset;
            if (t) {
                uni.makePhoneCall({
                    phoneNumber: t
                });
            }
        },
        oe(e) {
            var { attachmentList: i = [] } = (0, t.g)(e);
            if (i.length > 0) {
                uni.previewImage({
                    current: i[0],
                    urls: i
                });
            }
        },
        toggleRealReceiveInfo: (0, t._)(function () {
            var a;
            var that = this;
            var { parentOrderSn: r, isRealReceiveInfo: o } = that.item;
            if (r && !that.realLoading) {
                if (o) {
                    that.t('toggleRealReceiveInfo', {
                        isRealReceiveInfo: false,
                        privateInfo: that.item.privateInfo
                    });
                    return true;
                }
                that.realLoading = true;
                var d = (0, t.ax)();
                return (0, t.f)(
                    (0, t.b)(
                        e(
                            e({}, t.dn),
                            {},
                            {
                                data: {
                                    parentOrderSn: r,
                                    bizCode: 1,
                                    sceneCode: i[null === (a = null == d ? void 0 : d.pageProperties) || void 0 === a ? void 0 : a.page_name] || null
                                }
                            }
                        )
                    ).catch(() => {}),
                    function (i) {
                        that.realLoading = false;
                        if (null == i ? void 0 : i.result) {
                            var { isCustom: a, receiverName: r = '', receiverMobile: o = '', receiverAddressDetail: d = '', receiverAddress: n = '' } = i.result;
                            var l = a
                                ? {
                                      customList: (that.item.customList || []).map((i) => {
                                          var a = i.value;
                                          i.type === t.bF.PHONE ? (a = o) : i.type === t.bF.ADDRESS ? (a = n) : i.type === t.bF.USER_NAME && (a = r);
                                          return e(
                                              e({}, i),
                                              {},
                                              {
                                                  value: a
                                              }
                                          );
                                      })
                                  }
                                : {
                                      receiverName: r,
                                      receiverMobile: o,
                                      receiverAddressDetail: d,
                                      receiveAddress: n
                                  };
                            that.t('toggleRealReceiveInfo', {
                                isRealReceiveInfo: true,
                                realInfo: l,
                                privateInfo: {
                                    customList: that.item.customList,
                                    receiverName: that.item.receiverName,
                                    receiverMobile: that.item.receiverMobile,
                                    receiverAddressDetail: that.item.receiverAddressDetail,
                                    receiveAddress: that.item.receiveAddress
                                }
                            });
                            return true;
                        }
                    }
                );
            }
        }),
        of() {
            var { item: e, trackingData: i, showReceiveAddress: a } = this;
            if (null == i ? void 0 : i.copyAddressInfoBtn) {
                this.$click({
                    page_el_sn: i.copyAddressInfoBtn
                });
            }
            (0, t.P)({
                data: (0, t.dj)(e, a)
            });
        },
        og() {
            var { item: e } = this;
            if (null == e ? void 0 : e.purchaseCancelRemark) {
                (0, t.P)({
                    data: e.purchaseCancelRemark
                });
            }
        },
        em: (0, t._)(function () {
            var that = this;
            var i = !that.item.isRealReceiveInfo;
            return (0, t.f)(
                i && that.toggleRealReceiveInfo(),
                function (t) {
                    (i && !t) || that.t('onToggleEditAddressDialog');
                },
                !i
            );
        }),
        previewMentionCover(e) {
            var { urlIndex: i = 0, urlList: a = [] } = (0, t.g)(e);
            uni.previewImage({
                current: a[i],
                urls: a
            });
        },
        oh() {
            this.t('onModifySite');
        },
        oi() {
            var { item: e, trackingData: i } = this;
            if (null == i ? void 0 : i.copyCustomerRemarkBtn) {
                this.$click({
                    page_el_sn: i.copyCustomerRemarkBtn
                });
            }
            if (null == e ? void 0 : e.buyerMemo) {
                (0, t.P)({
                    data: e && e.buyerMemo
                });
            }
        },
        showRemarkDialog(e) {
            var { isPrivate: i } = (0, t.g)(e);
            var { canEditRemark: a } = this;
            if (a) {
                this.t('showRemarkDialog', {
                    isPrivate: i
                });
            }
        },
        oj() {
            this.s({
                showIllegalityExplain: true
            });
        },
        ok() {
            this.s({
                showIllegalityExplain: false
            });
        },
        doNothing() {},
        ol() {
            var { showReceiveAddress: e } = this;
            var { receiverName: i, receiverMobile: a, receiveAddress: s, customList: r = [] } = this.item;
            var o = !!(i || a || (e && s) || r.filter((i) => !(i.type === t.bF.ADDRESS && !e)).find((e) => [t.bF.USER_NAME, t.bF.PHONE, t.bF.ADDRESS].indexOf(e.type) > -1));
            return o !== this.hasPrivateData
                ? {
                      hasPrivateData: o
                  }
                : {};
        },
        showModifyAddressPanel() {
            this.t('showModifyAddressPanel');
        },
        updateItem() {
            this.t('updateItem');
        },
        om() {
            var e = (0, t.k)(this, '$currentPage.pageProperties.page_sn');
            if ([t.dk, t.dl, t.dm].map((e) => e.page_sn).includes(e)) {
                var { isHelpSellOrder: i, isHelpSellOwner: a } = this.item;
                if (!i || !a) {
                    var { virtualMobileStatus: s } = this.item;
                    if (s !== t.dg.NO_PHONE) {
                        this.s({
                            showVirtualMobileStatus: true
                        });
                    }
                }
            }
        },
        showApplyVirtualMobileDialog() {
            this.t('showApplyVirtualMobileDialog');
        },
        showProductCodeInputDialog() {
            this.t('showProductCodeInputDialog');
        }
    }
});
</script>
<style></style>
