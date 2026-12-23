<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="headerTitle"></el>
            <v class="order-refund-to-c-page" v-if="ready">
                <v class="g6_" v-if="showApplyType">
                    <v @tap.native.stop.prevent="selectApplyType($event, { item })" class="g6-" :data-item="item" v-for="(item, index) in applyTypeList" :key="index">
                        <v class="f2b">
                            <v class="dl6">{{ item.title }}</v>
                            <v class="f2c">{{ item.desc }}</v>
                        </v>

                        <v class="g7a"></v>
                    </v>
                </v>
                <v class="apply-refund-detail" v-else>
                    <v class="ciu">
                        <v @tap.native="parseEventDynamicCode($event, applyTypeList.length > 1 ? 'showChooseApplyTypeDialog' : '')" class="ao5">
                            <v class="ic">申请类型</v>
                            <v class="f1z">{{ APPLY_TYPE_MAP[applyType].title }}</v>
                            <v class="ev" v-if="applyTypeList.length > 1"></v>
                        </v>
                        <v @tap.native="showChooseReasonDialog" class="ao5">
                            <v class="ic">申请原因</v>
                            <v :class="'f1z ' + (REFUND_REASON_MAP[selectedReasonId] ? '' : 'g7b')">{{ REFUND_REASON_MAP[selectedReasonId] || '请选择' }}</v>
                            <v class="ev"></v>
                        </v>
                    </v>
                    <v class="ciu age">
                        <v class="t">退款商品</v>
                        <v class="b6c">
                            <v :class="'f10 ' + (refundSuborderMap[subOrder.subOrderSn].disable ? 'ab' : '')" v-for="(subOrder, index) in orderInfo.subOrderList" :key="index">
                                <v
                                    @tap.native="handleSelectSubOrder($event, { subOrderSn: subOrder.subOrderSn })"
                                    :class="'f15 left ' + (refundSuborderMap[subOrder.subOrderSn].selected && 'h7')"
                                    :data-sub-order-sn="subOrder.subOrderSn"
                                ></v>

                                <v class="right">
                                    <v @tap.native="handleSelectSubOrder($event, { subOrderSn: subOrder.subOrderSn })" class="ai0" :data-sub-order-sn="subOrder.subOrderSn">
                                        <v class="ellipsis">
                                            {{ subOrder.goodsName }}
                                            <text class="dl">{{ utils.getSubOrderDesc(subOrder) }}</text>
                                        </v>
                                    </v>
                                    <v class="f11">退款金额</v>
                                    <v class="ah4">
                                        <v :class="'f12 ' + (refundSuborderMap[subOrder.subOrderSn].selected && 'h7')">
                                            <v class="ay4">¥</v>
                                            <input
                                                @blur="handleAmountBlur"
                                                @input="handleAmountInput"
                                                :data-sub-order-sn="subOrder.subOrderSn"
                                                :disabled="refundSuborderMap[subOrder.subOrderSn].disable"
                                                placeholder="请输入退款金额"
                                                placeholderClass="aam"
                                                :value="refundSuborderMap[subOrder.subOrderSn].refundGoodsAmountStr"
                                            />
                                        </v>
                                        <v class="cve">最多可退¥{{ subOrder.realGoodsAmountStr }}</v>
                                    </v>
                                    <v class="f13" v-if="subOrder.platformDiscountAmount">(含平台红包)</v>
                                </v>
                            </v>
                        </v>
                        <v @tap.native="handleSelectFright" class="f14" v-if="freightItem.freightAmount">
                            <v class="left">
                                <v :class="'f15 ' + (freightItem.selected && 'h7')"></v>
                                运费
                            </v>
                            <v class="right">¥{{ freightItem.freightAmountStr }}</v>
                        </v>
                    </v>
                    <v class="ciu gn">
                        <v class="f16">
                            <v class="e1h">
                                <v class="b2z">补充描述</v>
                                <v class="f17">
                                    <v class="f18">{{ operationDesc.length }}</v>
                                    /{{ MAX_DESC_LENGTH }}
                                </v>
                            </v>
                            <v class="f19">
                                <text class="cz_" v-if="chooseReasonDialogVisible || confirmDialogVisible">{{ operationDesc }}</text>
                                <textarea
                                    autoHeight
                                    disableDefaultPadding
                                    @input="handleTextareaInput"
                                    class="f1_ cz_"
                                    :maxlength="MAX_DESC_LENGTH"
                                    placeholder="必填，您可以补充申请理由便于团长快速处理哦"
                                    :value="operationDesc"
                                    v-else
                                ></textarea>
                                <v class="amw">
                                    <ee
                                        @addImage="addThumbnail"
                                        @deleteGallery="deleteThumbnail"
                                        @onGalleryUrlChange="handleGalleryUrlChange"
                                        closeClass="bq"
                                        :countOneLine="4"
                                        :galleryUrl="imageList || []"
                                        :grap="24"
                                        imgClass="doe"
                                        itemClass="dtf"
                                        :itemHeight="152"
                                        :itemWidth="152"
                                        :length="MAX_IMG_NUM"
                                    ></ee>
                                </v>
                            </v>
                        </v>
                    </v>
                    <v class="ha">
                        <v class="br1">
                            <v @tap.native="handleSelectAll" class="left">
                                <v :class="'f15 ' + (isSelectAll && 'h7')"></v>
                                全选
                            </v>
                            <v class="right">
                                共退款：
                                <v class="ep">¥{{ totalRefundAmountStr }}</v>
                                <v @tap.native="handleTapSubmit" class="lf">{{ isEdit ? '确认修改' : '提交申请' }}</v>
                            </v>
                        </v>
                        <t></t>
                    </v>
                </v>
            </v>
            <v v-if="!showApplyType">
                <t></t>
                <v class="bis"></v>
            </v>
            <an id="_wxModal"></an>
            <p @close="hideChooseReasonDialog" :show="chooseReasonDialogVisible" title="请选择申请原因">
                <v class="vp" slot="body">
                    <v @tap.native="handleTapReasonItem($event, { reason: item })" class="vq" :data-reason="item" v-for="(item, index) in refundReasonList" :key="index">
                        {{ item.desc }}

                        <v class="vr" v-if="selectedReasonId === item.id"></v>
                    </v>
                    <t></t>
                </v>
            </p>
            <p @close="hideChooseApplyTypeDialog" :show="chooseApplyTypeDialogVisible" title="请选择申请类型">
                <v class="f1-" slot="body">
                    <v @tap.native="selectApplyType($event, { item })" class="f2a" :data-item="item" v-for="(item, index) in applyTypeList" :key="index">
                        <v class="f2b">
                            <v class="dl6">{{ item.title }}</v>
                            <v class="f2c">{{ item.desc }}</v>
                        </v>

                        <v class="vr" v-if="applyType === item.type"></v>
                    </v>
                    <t></t>
                </v>
            </p>
            <c @close="hideConfirmDialog" :showClose="false" v-if="confirmDialogVisible">
                <v class="c8j">
                    <v class="t">
                        是否要申请退款
                        <v class="ep">¥{{ totalRefundAmountStr }}</v>
                    </v>
                    <scroll-view scrollY class="a6q">
                        <v class="f10" v-if="item.selected" v-for="(item, index) in refundSuborderMap" :key="index">
                            <v class="left">
                                {{ item.goodsName }}
                                <block v-if="item.goodsSpecification">({{ item.goodsSpecification }})</block>
                            </v>

                            <v class="right">
                                退款
                                <v class="ep">¥{{ item.refundGoodsAmountStr }}</v>
                            </v>
                        </v>
                        <v class="f10" v-if="freightItem.selected">
                            <v class="left">运费</v>
                            <v class="right">
                                退款
                                <v class="ep">¥{{ freightItem.freightAmountStr }}</v>
                            </v>
                        </v>
                    </scroll-view>
                    <v class="z">
                        <v @tap.native="hideConfirmDialog" class="_">取消</v>
                        <v @tap.native="handleConfirmRefund" class="aa">确定</v>
                    </v>
                </v>
            </c>
            <dv @close="hideSubscribeGuide" @subscribe="subscribeMessage" v-if="subscribeGuideVisible"></dv>
            <pa @hiddenNewSubscribeGuide="hiddenNewSubscribeGuide" :limitsLineNumber="orderTemplateList.length" title="两步操作，退款状态及时同步" v-if="touchAllGuideDialog"></pa>
            <o1 @close="closeRepeatSubscribe" @repeatSubscribe="repeatSubscribe" :subscribeTimes="subscribeTimes" v-if="repeatSubscribeShow"></o1>
            <cs @closeDialog="closePublicNumberDialog" :orderSn="orderSn" :publicNumber="publicNumber" :refresh="showPublicNumberDialog" v-if="showPublicNumberDialog"></cs>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var s = require('../../../c');
var i = require('../../$/a5');
require('../../../n/bh/a');
var r = require('../../$/hh');
var a = require('../../$/kl');
var o = require('../../c');
var u = require('../../$/gr');
var n = require('../../$/hj');
var d = require('../../$/ho');
var l = require('../../$/hn');
function c(e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, s.b)(
        t(
            t(
                {
                    url: '/api/ktt_order/customer/after_sales/create',
                    method: 'POST'
                },
                e
            ),
            {},
            {
                $c: true,
                $e: true,
                $s: true
            }
        )
    );
}
function h(e) {
    if (void 0 === e) {
        e = {};
    }
    return (0, s.b)(
        t(
            t(
                {
                    url: '/api/ktt_order/customer/after_sales/modify',
                    method: 'POST'
                },
                e
            ),
            {},
            {
                $c: true,
                $e: true,
                $s: true
            }
        )
    );
}
var p = 'realGoodsAmount';
var b = [
    {
        type: r.R.REFUND,
        title: '我要退款（无需退货）',
        desc: '未收到货，或申请不退货直接退款'
    },
    {
        type: r.R.RETURN_GOODS,
        title: '我要退货退款',
        desc: '已收到货，申请寄回货物并退款'
    }
];
var f = b.reduce((e, t) => ((e[t.type] = t), e), {});
(0, i.p)({
    pageProperties: o.af,
    data: {
        MAX_DESC_LENGTH: 170,
        MAX_IMG_NUM: 6,
        MAX_CAN_REFUND_AMOUNT_KEY: p,
        REFUND_REASON_MAP: l.R,
        applyTypeList: b,
        APPLY_TYPE_MAP: f,
        refundReasonList: (0, d.g)(),
        REFUND_APPLY_TYPE: r.R,
        operationDesc: '',
        imageList: [],
        isEdit: false,
        showApplyType: false,
        headerTitle: '申请退款',
        applyType: r.R.REFUND,
        chooseReasonDialogVisible: false,
        selectedReasonId: '',
        orderInfo: {},
        freightItem: {},
        refundSuborderMap: {},
        totalRefundAmount: 0,
        totalRefundAmountStr: '0',
        isSelectAll: false,
        confirmDialogVisible: false,
        showPublicNumberDialog: false,
        publicNumber: s.bJ.INDEX_REFUND_DIALOG,
        orderRefundTemplateList: [],
        subscribeGuideVisible: false,
        subscribeTimes: 0,
        touchAllGuideDialog: false,
        repeatSubscribeShow: false
    },
    submitSuccessTime: 0,
    submiting: false,
    logList: [],
    onUnload() {
        if (this.timer) {
            clearTimeout(this.timer);
        }
        if (this.logList.find((e) => 'repeat tap' === e.op)) {
            this.$errorV2({
                name: 'repeat_refund_submit',
                errorCode: 17728302,
                data: {
                    submitSuccessTime: this.submitSuccessTime,
                    activityNo: (this.orderInfo || {}).activityNo,
                    logList: this.logList
                }
            });
        }
    },
    onSignIn() {
        this.setBaseData();
        this.initData();
    },
    setBaseData() {
        var { order_sn: e } = this.$query;
        this.setData({
            orderSn: e
        });
    },
    initData: (0, s._)(function () {
        var that = this;
        that.$showLoading({
            mask: true
        });
        return (0, s.n)(
            (0, s.o)(
                function () {
                    that.loadSubscribeData();
                    return (0, s.f)(Promise.all([that.getAfterSalesDetail(), that.getOrderDetail()]), function () {
                        that.initApplyStatus();
                        that.setEditStatus();
                    });
                },
                function () {
                    that.$error({
                        msg: 'orderRefundToC initData error'
                    });
                }
            ),
            function () {
                that.$hideLoading();
            }
        );
    }),
    getAfterSalesDetail: (0, s._)(function () {
        var that = this;
        var { orderSn: i } = that;
        if (i) {
            return (0, s.f)(
                that.$baseRequest(
                    t(
                        t({}, a.a),
                        {},
                        {
                            data: {
                                parentOrderSn: i,
                                afterSalesBizSn: i
                            }
                        }
                    )
                ),
                function (t) {
                    if (t && t.result) {
                        var { result: s } = t;
                        if (!(null == s ? void 0 : s.afterSalesBizSn)) {
                            return;
                        }
                        that.setData({
                            isEdit: true
                        });
                        that.lastAfterSalesDetail = s;
                    }
                }
            );
        }
    }),
    loadSubscribeData() {
        var that = this;
        s.cA.getInstance().then(function (t) {
            if (void 0 === t) {
                t = {};
            }
            var { refund: i } = (0, s.k)(t, 'templateVoMap') || {};
            that.setData({
                orderRefundTemplateList: i || []
            });
        });
    },
    initApplyStatus() {
        var { isEdit: e, orderInfo: i } = this;
        var a = {};
        if (i.subActivityType === s.S.LOCAL_LIFE) {
            a.applyTypeList = b.filter((e) => e.type === r.R.REFUND);
        }
        if (e) {
            var o = (this.lastAfterSalesDetail || {}).applyType;
            var u = o === r.R.RETURN_GOODS ? '修改退货退款申请' : '修改申请';
            this.initApplyReasonList(o);
            a.headerTitle = u;
        } else {
            a.showApplyType = true;
            a.headerTitle = '请选择退款类型';
        }
        this.setData(
            t(
                t({}, a),
                {},
                {
                    ready: true
                }
            )
        );
    },
    initApplyReasonList(e) {
        this.setData({
            refundReasonList: (0, d.g)(e === r.R.RETURN_GOODS ? 'return' : 'refund')
        });
    },
    selectApplyType: (0, s._)(function (e) {
        var t = false;
        var that = this;
        var { item: a } = (0, s.g)(e);
        var o = a.type;
        that.$click({
            page_el_sn: o === r.R.REFUND ? 5508426 : 5508425
        });
        return (0, s.d)(
            function () {
                if (o === r.R.RETURN_GOODS) {
                    return (0, s.f)(
                        that.$showModal({
                            title: '您确认已收货，申请退货退款吗？',
                            content: '需要您寄回商品，请确认已收货',
                            cancelText: '暂不申请',
                            confirmText: '确定申请',
                            isInPage: true
                        }),
                        function (e) {
                            that.$click({
                                page_el_sn: e.confirm ? 5509644 : 5509647
                            });
                            e.confirm || (t = true);
                        }
                    );
                }
            },
            function (e) {
                if (t) {
                    return e;
                }
                that.initApplyReasonList(o);
                that.hideChooseApplyTypeDialog();
                that.setData({
                    applyType: o,
                    showApplyType: false,
                    headerTitle: o === r.R.REFUND ? '申请退款' : '申请退货退款'
                });
            }
        );
    }),
    getReasonIdByText(e) {
        var t = '';
        Object.entries(l.R).find((s) => {
            var [i, r] = s;
            if (e === r) {
                t = i;
                return true;
            }
        });
        t || (t = n.D);
        return t;
    },
    getOrderDetail: (0, s._)(function () {
        var that = this;
        var { orderSn: i } = that;
        return (0, s.f)(
            that.$baseRequest(
                t(
                    t({}, s.fy),
                    {},
                    {
                        data: {
                            parent_order_sn: i
                        }
                    }
                )
            ),
            function (t) {
                var i = (0, s.k)(t, 'result.order') || {};
                that.setData({
                    orderInfo: (0, s.ec)(i),
                    refundSuborderMap: that.getRefundSuborderMapBySuborder(i.subOrderList)
                });
                that.initFreightItem();
            }
        );
    }),
    getRefundSuborderMapBySuborder: (t) =>
        t.reduce((t, s) => {
            var i = s.realGoodsAmount <= 0;
            return Object.assign(
                t,
                e({}, s.subOrderSn, {
                    disable: i,
                    refundGoodsAmount: 0,
                    refundGoodsAmountStr: i ? '0' : '',
                    selected: false,
                    goodsName: s.goodsName,
                    goodsSpecification: s.goodsSpecification
                })
            );
        }, {}),
    initFreightItem() {
        var { orderInfo: e } = this;
        var { shippingAmount: t, serviceAmount: i } = e;
        var r = t || i;
        var a = {
            selected: false,
            freightAmount: r,
            freightAmountStr: s.N.price(r, 100)
        };
        this.setData({
            freightItem: a
        });
    },
    setEditStatus() {
        var { isEdit: e, refundSuborderMap: t, freightItem: i } = this;
        if (e && this.lastAfterSalesDetail) {
            var a = this.lastAfterSalesDetail.applyType || r.R.REFUND;
            var o = (0, s.k)(this.lastAfterSalesDetail, 'applyExtension.subExtensions') || [];
            var u = (0, s.k)(this.lastAfterSalesDetail, 'applyExtension.description') || '';
            var n = (0, s.k)(this.lastAfterSalesDetail, 'applyExtension.imageList') || [];
            var d = (0, s.k)(this.lastAfterSalesDetail, 'applyExtension.reason') || '';
            var l = (0, s.k)(this.lastAfterSalesDetail, 'applyExtension.refundShippingAmount') || 0;
            o.forEach((e) => {
                Object.assign(t[e.orderSn], {
                    selected: true,
                    subOrderSn: e.orderSn,
                    refundGoodsAmount: e.refundGoodsAmount,
                    refundGoodsAmountStr: s.N.price(e.refundGoodsAmount, 100)
                });
            });
            Object.assign(i, {
                selected: l > 0
            });
            this.setData({
                applyType: a,
                operationDesc: u,
                imageList: n.map((e) => ({
                    url: e
                })),
                selectedReasonId: this.getReasonIdByText(d),
                refundSuborderMap: t,
                freightItem: i
            });
            this.updateTotalStatus();
        }
    },
    updateRefundSuborderMap(e, t) {
        var { refundSuborderMap: s } = this;
        Object.assign(s[e], t);
        this.setData({
            refundSuborderMap: s
        });
        this.updateTotalStatus();
    },
    checkSelectAll() {
        var { refundSuborderMap: e, freightItem: t } = this;
        var s = !t.freightAmount || t.selected;
        return Object.values(e).reduce((e, t) => e && (t.disable || t.selected), true) && s;
    },
    handleSelectSubOrder(e) {
        var t = (0, s.g)(e, 'subOrderSn');
        var { refundSuborderMap: i, orderInfo: r } = this;
        var a = i[t];
        if (!a.disable) {
            var o = {
                selected: !a.selected
            };
            if (!a.selected && '' === a.refundGoodsAmountStr) {
                var u = r.subOrderList.find((e) => e.subOrderSn === t)[p];
                o.refundGoodsAmount = u;
                o.refundGoodsAmountStr = s.N.price(u, 100);
            }
            this.updateRefundSuborderMap(t, o);
        }
    },
    handleAmountInput(e) {
        var { value: t, subOrderSn: i } = (0, s.g)(e);
        var { refundSuborderMap: r } = this;
        (0, s.c5)(r, i + '.refundGoodsAmountStr', t);
        (0, s.c5)(r, i + '.refundGoodsAmount', Math.round(100 * parseFloat(t)));
        this.setData({
            refundSuborderMap: r
        });
    },
    handleAmountBlur(e) {
        var { value: t, subOrderSn: i } = (0, s.g)(e);
        var { success: r, errorMsg: a, validateValue: o } = this.validateRefund(t, i);
        r ||
            this.$showToast({
                title: a
            });
        this.updateRefundSuborderMap(i, {
            selected: true,
            refundGoodsAmountStr: o,
            refundGoodsAmount: Math.round(100 * parseFloat(o))
        });
    },
    validateRefund(e, t) {
        var i = e.split('.');
        var r = i.length > 2 || (i[0].length > 1 && 0 === i[0].indexOf('0'));
        if (!/^[0-9]+([.]{1}[0-9]{0,2}){0,1}$/.test(e) || parseFloat(e, 10) < 0.01 || r) {
            return {
                success: false,
                errorMsg: '请输入正确的金额数',
                validateValue: '0'
            };
        }
        var a = Math.round(100 * parseFloat(e, 10));
        var { orderInfo: o } = this;
        var u = o.subOrderList.find((e) => e.subOrderSn === t)[p];
        return a > u
            ? {
                  success: false,
                  errorMsg: '输入退款金额超出范围',
                  validateValue: s.N.price(u, 100)
              }
            : {
                  success: true,
                  validateValue: e
              };
    },
    handleSelectFright() {
        var { freightItem: e } = this;
        this.setData({
            'freightItem.selected': !e.selected
        });
        this.updateTotalStatus();
    },
    handleSelectAll() {
        var { refundSuborderMap: e, isSelectAll: t, freightItem: i, orderInfo: r } = this;
        if (r.subOrderList) {
            r.subOrderList.forEach((i) => {
                var r = e[i.subOrderSn];
                if (!r.disable && ((r.selected = !t), !t && '' === r.refundGoodsAmountStr)) {
                    var a = i[p];
                    r.refundGoodsAmount = a;
                    r.refundGoodsAmountStr = s.N.price(a, 100);
                }
            });
            var a = {
                refundSuborderMap: e
            };
            if (i.freightAmount) {
                i.selected = !t;
                a.freightItem = i;
            }
            this.setData(a);
            this.updateTotalStatus();
        }
    },
    updateTotalStatus() {
        var { refundSuborderMap: e, freightItem: t } = this;
        var i = Object.values(e).reduce((e, t) => e + (t.selected ? t.refundGoodsAmount : 0), 0) + (t.selected ? t.freightAmount : 0);
        var r = s.N.price(i, 100);
        this.setData({
            totalRefundAmount: i,
            totalRefundAmountStr: r,
            isSelectAll: this.checkSelectAll()
        });
    },
    showChooseReasonDialog() {
        this.setData({
            chooseReasonDialogVisible: true
        });
    },
    hideChooseReasonDialog() {
        this.setData({
            chooseReasonDialogVisible: false
        });
    },
    showChooseApplyTypeDialog() {
        this.setData({
            chooseApplyTypeDialogVisible: true
        });
    },
    hideChooseApplyTypeDialog() {
        this.setData({
            chooseApplyTypeDialogVisible: false
        });
    },
    handleTapReasonItem(e) {
        var t = (0, s.g)(e, 'reason');
        this.setData({
            selectedReasonId: t.id
        });
        this.hideChooseReasonDialog();
    },
    handleTextareaInput(e) {
        var t = (0, s.g)(e, 'value') || '';
        this.setData({
            operationDesc: t
        });
    },
    handleGalleryUrlChange(e) {
        var { galleryUrl: t } = (0, s.g)(e);
        this.setData({
            imageList: t
        });
    },
    deleteThumbnail(e) {
        var { imageList: t = [] } = this;
        var { index: i } = (0, s.g)(e);
        t.splice(i, 1);
        this.setData({
            imageList: t
        });
    },
    addThumbnail: (0, s._)(function () {
        var that = this;
        return (0, s.f)(
            that.chooseImg().catch((e) => {}),
            function (t) {
                if (!((t = t || []).length <= 0)) {
                    var i = [];
                    that.$showLoading({
                        mask: true
                    });
                    var r = [];
                    return (0, s.n)(
                        (0, s.fv)(t.entries(), function (e) {
                            var [t, a] = e;
                            return (0, s.f)(
                                (0, s.at)({
                                    filePath: a,
                                    anti: true,
                                    antiOptions: {
                                        routeType: s.R.BASE_PICTURE_RISK,
                                        pictureTypeCode: u.A.CUSTOMER_EDIT_AFTER_SALES,
                                        hideToast: true
                                    }
                                }).catch((e) => {}),
                                function (e) {
                                    var { originUrl: s } = e || {};
                                    s
                                        ? i.push({
                                              url: s
                                          })
                                        : r.push(t);
                                }
                            );
                        }),
                        function () {
                            that.$hideLoading();
                            if (r.length > 0) {
                                var t = r.reduce((e, t) => (e ? e + '、' + (t + 1) : t + 1), '');
                                that.$showToast({
                                    title: '第' + t + '张图片存在违规信息，请重新上传',
                                    duration: 2000
                                });
                            }
                            i = i.filter((e) => e.url);
                            var { imageList: s } = that;
                            that.setData({
                                imageList: s.concat(i)
                            });
                        }
                    );
                }
            }
        );
    }),
    chooseImg: (0, s._)(function () {
        var { imageList: e } = this;
        var t = 6 - e.length;
        return t <= 0
            ? []
            : (0, s.f)(
                  (0, s.as)({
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
    handleTapSubmit() {
        this.$click({
            page_el_sn: 4741080
        });
        this.submitSuccessTime
            ? this.logList.push({
                  op: 'repeat tap',
                  position: 'submitBtn'
              })
            : this.checkSubmit() &&
              this.setData({
                  confirmDialogVisible: true
              });
    },
    hideConfirmDialog() {
        this.setData({
            confirmDialogVisible: false
        });
    },
    handleConfirmRefund: (0, s.bX)(
        (0, s._)(function () {
            var that = this;
            if (!that.submiting) {
                if (!that.submitSuccessTime) {
                    that.submiting = true;
                    return (0, s.f)(
                        that.customerEditAfterSales().catch((e) => {}),
                        function (t) {
                            that.submiting = false;
                            if (t) {
                                that.submitSuccessTime = Date.now();
                                that.$showToast({
                                    title: '提交成功'
                                });
                                that.hideConfirmDialog();
                                that.afterRefundSuccess();
                            }
                        }
                    );
                }
                that.logList.push({
                    op: 'repeat tap',
                    position: 'confirmBtn'
                });
            }
        }),
        500
    ),
    backToOrder() {
        if (this.timer) {
            clearTimeout(this.timer);
        }
        var e = () => {
            var { showPublicNumberDialog: e, touchAllGuideDialog: t, subscribeGuideVisible: i, repeatSubscribeShow: r } = this;
            e || t || i || r
                ? this.logList.push({
                      op: 'backToOrder fail',
                      data: {
                          showPublicNumberDialog: e,
                          touchAllGuideDialog: t,
                          subscribeGuideVisible: i,
                          repeatSubscribeShow: r
                      }
                  })
                : (0, s.dy)();
        };
        this.submitSuccessTime && Date.now() - this.submitSuccessTime < 1000
            ? (this.logList.push({
                  op: 'backToOrder',
                  sleep: true
              }),
              (this.timer = setTimeout(() => {
                  e();
              }, 1000)))
            : (this.logList.push({
                  op: 'backToOrder',
                  sleep: false
              }),
              e());
    },
    afterRefundSuccess() {
        this.updatePublicNumberGuide(s.bJ.INDEX_REFUND_DIALOG);
    },
    checkSubscribe() {
        var { orderRefundTemplateList: e } = this;
        e.length ? this.guideAndSubscribe() : this.backToOrder();
    },
    guideAndSubscribe: (0, s._)(function () {
        var that = this;
        var { orderRefundTemplateList: t } = that;
        return (0, s.f)((0, s.F)(t), function (t) {
            var { allAuth: s, mainSwitch: i, canUseRequestSubscribeFunc: r } = t;
            r && i
                ? s
                    ? that.subscribeMessage()
                    : (that.setData({
                          subscribeGuideVisible: true
                      }),
                      that.logList.push({
                          op: 'showSubscribeGuide'
                      }))
                : that.backToOrder();
        });
    }),
    hideSubscribeGuide() {
        this.setData({
            subscribeGuideVisible: false
        });
    },
    subscribeMessage: (0, s._)(function (e) {
        if (void 0 === e) {
            e = {};
        }
        var that = this;
        var { orderRefundTemplateList: i, orderSn: r, subscribeTimes: a } = that;
        return (0, s.f)((0, s.F)(i), function (o) {
            var { allAccept: u, allAuth: n } = o;
            (e && e.repeat) ||
                that.setData({
                    subscribeTimes: 0
                });
            n ||
                0 !== a ||
                that.setData({
                    touchAllGuideDialog: true
                });
            that.logList.push({
                op: 'subscribeMessage',
                allAuth: n,
                subscribeTimes: a
            });
            (0, s.cz)({
                templateList: i,
                orderSn: r,
                scene: 'orderRefundToC',
                directLog: true,
                onAbort: () => {
                    that.setData({
                        touchAllGuideDialog: false
                    });
                    that.backToOrder();
                },
                onComplete: () => {
                    that.logList.push({
                        op: 'subscribeMessage onComplete'
                    });
                    that.setData({
                        touchAllGuideDialog: false
                    });
                },
                onSuccess: function (e) {
                    var { acceptCnt: s } = void 0 === e ? {} : e;
                    that.logList.push({
                        op: 'subscribeMessage onSuccess',
                        acceptCnt: s,
                        allAccept: u,
                        subscribeTimes: that.subscribeTimes
                    });
                    if (!u && s >= 1) {
                        var { subscribeTimes: i } = that;
                        i += 1;
                        that.$showToast({
                            title: '订阅成功'
                        });
                        if (i < 20) {
                            return void that.setData({
                                subscribeTimes: i,
                                repeatSubscribeShow: true
                            });
                        }
                    }
                    that.backToOrder();
                }
            });
        });
    }),
    closeRepeatSubscribe() {
        this.logList.push({
            op: 'closeRepeatSubscribe'
        });
        this.setData({
            repeatSubscribeShow: false
        });
        this.backToOrder();
    },
    repeatSubscribe() {
        this.logList.push({
            op: 'repeatSubscribe'
        });
        this.setData({
            repeatSubscribeShow: false
        });
        this.subscribeMessage({
            repeat: true
        });
    },
    hiddenNewSubscribeGuide() {
        this.logList.push({
            op: 'hiddenNewSubscribeGuide'
        });
        this.setData({
            touchAllGuideDialog: false
        });
    },
    subscribeSuccess(e) {
        var { success: t } = (0, s.g)(e);
        if (t) {
            var { subscribeTimes: i } = this;
            if ((i += 1) < 20) {
                this.setData({
                    subscribeTimes: i,
                    repeatSubscribeShow: true
                });
            }
        } else {
            this.backToOrder();
        }
    },
    updatePublicNumberGuide(e) {
        this.logList.push({
            op: 'showPublicNumberDialog'
        });
        this.setData({
            showPublicNumberDialog: true,
            publicNumber: e
        });
    },
    closePublicNumberDialog(e) {
        var { subscribe: t } = (0, s.g)(e);
        this.logList.push({
            op: 'closePublicNumberDialog',
            subscribe: t
        });
        this.setData({
            showPublicNumberDialog: false
        });
        t
            ? this.$addNextShowCallback(() => {
                  this.checkSubscribe();
              })
            : this.checkSubscribe();
    },
    checkSubmit() {
        var { operationDesc: e, selectedReasonId: t } = this;
        var { success: s = false, errorMsg: i } = this.checkSelectedSubOrder();
        return s
            ? l.R[t]
                ? !!e ||
                  (this.$showToast({
                      title: '补充描述不得为空'
                  }),
                  false)
                : (this.$showToast({
                      title: '您还未选择申请原因'
                  }),
                  false)
            : (this.$showToast({
                  title: i
              }),
              false);
    },
    checkSelectedSubOrder() {
        var { refundSuborderMap: e, freightItem: t } = this;
        var s = Object.entries(e).filter((e) => {
            var [t, s] = e;
            return s.selected;
        });
        if (!(0 !== s.length || (t.freightAmount && t.selected))) {
            return {
                success: false,
                errorMsg: '请选择退款商品'
            };
        }
        for (var [i, r] of s) {
            var { success: a, errorMsg: o } = this.validateRefund(r.refundGoodsAmountStr, i);
            if (!a) {
                return {
                    success: a,
                    errorMsg: o
                };
            }
        }
        return {
            success: true
        };
    },
    customerEditAfterSales: (0, s._)(function () {
        var that = this;
        var { orderSn: t, operationDesc: i, imageList: r, isEdit: a, selectedReasonId: o, refundSuborderMap: u, totalRefundAmount: n, freightItem: d, applyType: p } = that;
        var b = a ? h : c;
        var f = Object.entries(u)
            .filter((e) => {
                var [t, s] = e;
                return s.selected;
            })
            .map((e) => {
                var [t, s] = e;
                return {
                    subOrderSn: t,
                    refundGoodsAmount: s.refundGoodsAmount
                };
            });
        return (0, s.o)(
            function () {
                that.$showLoading({
                    mask: true
                });
                return (0, s.f)(
                    b({
                        data: {
                            apply_type: p,
                            parent_order_sn: t,
                            refund_amount: n,
                            operation_desc: i,
                            image_list: r.map((e) => e.url),
                            reason: l.R[o],
                            sub_order_list: f,
                            need_refund_shipping_fee: d.selected
                        }
                    }),
                    function () {
                        that.$hideLoading();
                        return true;
                    }
                );
            },
            function (t) {
                that.$hideLoading();
                that.$showToast({
                    title: t.errorMsg || '系统错误'
                });
                return false;
            }
        );
    })
});
</script>
<style>
.g6_ {
    background-color: #fff;
    line-height: 1;
    min-height: 100vh;
    padding-left: 32rpx;
}
.g6_ .g6- {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 160rpx;
    justify-content: space-between;
    padding-right: 32rpx;
}
.g6_ .g6- .f2b .dl6 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
    margin-bottom: 16rpx;
}
.g6_ .g6- .f2b .f2c {
    color: #9c9c9c;
    font-size: 28rpx;
}
.g6_ .g6- .g7a {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-repeat: no-repeat;
    background-size: cover;
    height: 32rpx;
    margin-top: -30rpx;
    width: 28rpx;
}
.ciu {
    background-color: #fff;
    margin-bottom: 24rpx;
}
.ciu .t {
    font-weight: 700;
    padding-left: 32rpx;
}
.ciu .ao5,
.ciu .t {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    font-size: 32rpx;
    height: 104rpx;
}
.ciu .ao5 {
    padding: 0 32rpx;
}
.ciu .ao5 .ic {
    color: #151516;
    flex-shrink: 0;
    font-weight: 700;
    margin-right: 32rpx;
}
.ciu .ao5 .f1z {
    color: #58595b;
    flex: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ciu .ao5 .f1z.g7b {
    color: #9c9c9c;
}
.ciu .ao5 .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/7f48.png.slim.png');
    flex-shrink: 0;
    height: 48rpx;
    margin-left: 8rpx;
    white-space: nowrap;
    width: 24rpx;
}
.ciu .ao5 .ev,
.f15 {
    background-size: contain;
}
.f15 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5b99.png');
    height: 36rpx;
    width: 36rpx;
}
.f15.h7 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c145.png');
}
.age .b6c .f10 {
    align-items: flex-start;
    display: flex;
    padding: 28rpx 32rpx;
}
.age .b6c .f10:not(:last-of-type) {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.age .b6c .f10.ab {
    opacity: 0.5;
}
.age .b6c .f10 .left {
    flex-shrink: 0;
    margin-top: 4rpx;
}
.age .b6c .f10 .right {
    margin-left: 24rpx;
}
.age .b6c .f10 .right .ai0 {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    font-size: 30rpx;
    line-height: 44rpx;
    padding-bottom: 24rpx;
}
.age .b6c .f10 .right .ai0 .ellipsis {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.age .b6c .f10 .right .ai0 .ellipsis .dl {
    color: #58595b;
}
.age .b6c .f10 .right .f11 {
    font-size: 30rpx;
    line-height: 1;
    margin-top: 32rpx;
}
.age .b6c .f10 .right .ah4 {
    justify-content: space-between;
    margin-top: 26rpx;
}
.age .b6c .f10 .right .ah4,
.age .b6c .f10 .right .ah4 .f12 {
    align-items: center;
    display: flex;
}
.age .b6c .f10 .right .ah4 .f12 .ay4 {
    font-size: 40rpx;
    line-height: 1;
    margin-right: 8rpx;
}
.age .b6c .f10 .right .ah4 .f12 input {
    font-size: 48rpx;
    font-weight: 700;
    height: 58rpx;
}
.age .b6c .f10 .right .ah4 .f12 .aam {
    color: #9c9c9c;
    font-size: 30rpx;
    font-weight: 400;
}
.age .b6c .f10 .right .ah4 .f12.h7 {
    color: #ff6722;
}
.age .b6c .f10 .right .ah4 .cve {
    color: #9c9c9c;
    flex-shrink: 0;
    font-size: 30rpx;
    line-height: 1;
}
.age .b6c .f10 .right .f13 {
    color: #9c9c9c;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 12rpx;
    text-align: right;
}
.age .f14 {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    font-size: 30rpx;
    justify-content: space-between;
    line-height: 1;
    padding: 32rpx;
}
.age .f14,
.age .f14 .left {
    align-items: center;
    display: flex;
}
.age .f14 .left {
    color: #151516;
}
.age .f14 .left .f15 {
    margin-right: 24rpx;
}
.age .f14 .right {
    color: #58595b;
}
.gn .f16 .e1h {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 104rpx;
    line-height: 1;
    padding: 32rpx;
}
.gn .f16 .e1h .b2z {
    font-size: 32rpx;
    font-weight: 700;
}
.gn .f16 .e1h .f17 {
    color: #9c9c9c;
    display: flex;
    font-size: 28rpx;
    margin-left: 24rpx;
}
.gn .f16 .e1h .f17 .f18 {
    color: #58595b;
}
.gn .f16 .f19 {
    padding: 24rpx 32rpx 32rpx;
    width: 100%;
}
.gn .f16 .cz_ {
    color: #58595b;
    display: block;
    font-size: 30rpx;
    line-height: 44rpx;
    margin-bottom: 40rpx;
    min-height: 160rpx;
    overflow: hidden;
}
.gn .f16 .f1_ {
    width: 100%;
}
.gn .f16 .amw {
    display: flex;
    flex-wrap: wrap;
}
.bis {
    height: 140rpx;
}
.ha {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    bottom: 0;
    left: 0;
    position: fixed;
    right: 0;
    z-index: 10;
}
.ha .br1 {
    color: #58595b;
    font-size: 28rpx;
    height: 140rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.ha .br1,
.ha .br1 .left {
    align-items: center;
    display: flex;
}
.ha .br1 .left .f15 {
    margin-right: 12rpx;
}
.ha .br1 .right {
    align-items: center;
    display: flex;
}
.ha .br1 .right .ep {
    color: #ff6722;
    font-size: 36rpx;
    margin-right: 24rpx;
}
.ha .br1 .right .lf {
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 90rpx;
    line-height: 90rpx;
    text-align: center;
    width: 234rpx;
}
.vr {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8449.png.slim.png');
    background-size: contain;
    height: 40rpx;
    margin-right: 32rpx;
    width: 40rpx;
}
.vp {
    background-color: #fff;
    padding-left: 32rpx;
}
.vp .vq {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #58595b;
    display: flex;
    font-size: 32rpx;
    height: 96rpx;
    justify-content: space-between;
}
.f1- {
    background-color: #fff;
    line-height: 1;
    min-height: 40vh;
    padding-left: 32rpx;
}
.f1- .f2a {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    color: #58595b;
    display: flex;
    font-size: 32rpx;
    height: 140rpx;
    justify-content: space-between;
}
.f1- .f2a .f2b .dl6 {
    color: #151516;
    font-size: 32rpx;
    margin-bottom: 16rpx;
}
.f1- .f2a .f2b .f2c {
    color: #9c9c9c;
    font-size: 28rpx;
}
.c8j {
    background-color: #fff;
    border-radius: 16rpx;
    color: #151516;
    overflow: hidden;
    width: 580rpx;
}
.c8j .ep {
    color: #ff6722;
}
.c8j .t {
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    justify-content: center;
    line-height: 46rpx;
    margin-top: 48rpx;
}
.c8j .a6q {
    max-height: 400rpx;
}
.c8j .f10 {
    align-items: center;
    display: flex;
    font-size: 26rpx;
    height: 80rpx;
    justify-content: space-between;
    margin: 0 auto;
    width: 516rpx;
}
.c8j .f10:not(:first-of-type) {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
}
.c8j .f10 .left {
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    display: -webkit-box;
    max-width: 350rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: normal;
    word-break: break-all;
}
.c8j .f10 .right {
    color: #58595b;
    display: flex;
}
.c8j .z {
    align-items: stretch;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    font-size: 34rpx;
    height: 112rpx;
    line-height: 112rpx;
    margin-top: 20rpx;
}
.c8j .z ._ {
    border-right: 1px solid rgba(0, 0, 0, 0.03);
    color: #9c9c9c;
}
.c8j .z ._,
.c8j .z .aa {
    flex: 1;
    text-align: center;
}
.c8j .z .aa {
    color: var(--theme-color-green, #07c160);
    font-weight: 700;
}
</style>
