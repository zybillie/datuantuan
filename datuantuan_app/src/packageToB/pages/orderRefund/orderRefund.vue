<template>
    <view>
        <r style="display: contents">
            <el usePlace :title="pageTitle"></el>
            <v class="be5">
                <v class="gte" v-if="canCancel">
                    <text v-if="orderItem.subActivityType === SUB_ACTIVITY_TYPE.LOCAL_LIFE">商品取消后将归还库存，此订单金额将在全额退款后解冻</text>
                    <text v-else>温馨提示：商品取消后将归还库存，无法核销哦～</text>
                </v>
                <v class="gte" v-else-if="orderItem.subActivityType === SUB_ACTIVITY_TYPE.LOCAL_LIFE">此订单金额将在全额退款后解冻</v>
                <v class="gtf" v-if="helpSellerSuggestRefundAmountStr || applyRefundAmountStr">
                    <v @tap.native="toggleAfterSaleDetail" :class="'gtg ' + (afterSalesRefundVisible ? 'gth' : '')">
                        <v class="gti" v-if="helpSellerSuggestRefundAmountStr">帮卖团长建议退款￥{{ helpSellerSuggestRefundAmountStr }}</v>
                        <v class="gtj" v-if="applyRefundAmountStr">
                            团员申请退款￥{{ applyRefundAmountStr }}
                            <v @tap.native.stop.prevent="handleAutoFillRefund" class="b9y" v-if="showAutoFillBtn">自动填写退款金额</v>
                        </v>
                    </v>
                    <v @tap.native.stop.prevent="move" class="gtk" v-if="afterSalesRefundVisible">
                        <u3 :afterSalesInfo="afterSalesInfo" :item="orderItem"></u3>
                    </v>
                </v>
                <v class="refund-goods-list">
                    <u0 @change="handleChangeGoods" :canCancel="canCancel" :index="index" :item="item" v-for="(item, index) in refundList" :key="index"></u0>
                </v>
                <v @tap.native="handleSelectFreight" :class="'gtl ' + (freightItem.disabled ? 'b' : '')" v-if="freightItem.show">
                    <v class="gtm">
                        <m :select="freightItem.selected"></m>
                    </v>
                    <v class="gtn">运费</v>
                    <v class="gto">
                        <v class="lj">￥</v>
                        <v class="lk">{{ freightItem.freightAmountStr }}</v>
                    </v>
                    <v class="gtp" v-if="freightItem.refundAmount">(已退￥{{ freightItem.refundAmountStr }})</v>
                </v>
                <v class="ggs">
                    <v class="azl">退款说明</v>
                    <v class="git">
                        <textarea
                            autoHeight
                            disableDefaultPadding
                            @input="handleTextareaInput"
                            class="giv"
                            :maxlength="200"
                            placeholder="输入退款原因等信息"
                            :value="refundDesc"
                            v-if="!pagePopupVisible"
                        ></textarea>
                        <v class="giu">{{ refundDesc.length }}/200</v>
                    </v>
                </v>
                <v class="gtq" v-if="fetched">
                    <v class="d_w">
                        <v @tap.native="handleSelectAll" class="c3w">
                            <m :select="selectedAll"></m>
                            <text>全选</text>
                        </v>
                        <v class="c3q">
                            <v class="gtr">
                                <v class="gts">共退款：</v>
                                <v class="fo5">￥</v>
                                <v class="ry">{{ totalRefundAmountStr }}</v>
                            </v>
                            <v class="gtt" v-if="totalRefundPlatformDiscountAmount > 0">含平台补贴￥{{ totalRefundPlatformDiscountAmountStr }}</v>
                        </v>
                        <v @tap.native="handleRefund" class="gtu">退款</v>
                    </v>
                    <t></t>
                </v>
                <v class="gtv">
                    <t></t>
                </v>
            </v>
            <an id="_wxModal"></an>
            <u1
                @close="closeRefundConfirm"
                @confirm="submit"
                @supplyPurchase="handleSupplyPurchase"
                :canCancel="canCancel"
                :freightItem="freightItem"
                :hasVoucherUsed="hasVoucherUsed"
                :refundList="refundList"
                :totalRefundAmount="totalRefundAmountStr"
                v-if="showRefundConfirm"
            ></u1>
            <c9 :afterFullRefund="showCancelOrderIsAfterFullRefund" @cancel="closeCancelOrderDialog" @confirm="doCancelOrder" v-if="showCancelOrder"></c9>
            <u2
                @close="closeSuborderFullRefundConfirmDialogAndBack"
                @confirm="doCancelFullRefundSuborder"
                :fullRefundList="fullRefundSuborderList"
                :refundList="refundList"
                v-if="showSuborderFullRefundConfirmDialog"
            ></u2>
            <i wxModal cancelText="取消" confirmText="确定" contentClass="gtw" id="autoFillConfirmModal">
                <v class="t" v-if="canCancel">
                    <v>系统为您自动选中团员申请退款</v>
                    <v>
                        商品并填写退款金额，
                        <text>取消件数</text>
                    </v>
                    <v>
                        <text>仍需您自行确认</text>
                    </v>
                </v>
                <v class="t" v-else>
                    <v>系统为您自动选中团员申请退款</v>
                    <v>商品并填写退款金额</v>
                </v>
                <v @tap.native.stop.prevent="toggleCheckAutoFillConfirm" class="gtx">
                    <m height="36" :select="noAutoFillConfirm" width="36"></m>
                    <v class="a5-">不再提示</v>
                </v>
            </i>
        </r>
    </view>
</template>

<script>
var e = require('../../../@babel/runtime/a');
var t = require('../../../@babel/runtime/w');
var n = require('../../../c');
var r = require('../../$/a5');
var o = require('../../c');
var a = t(
    {
        data: {}
    },
    {
        closeSuborderFullRefundConfirmDialog() {
            this.setData({
                showSuborderFullRefundConfirmDialog: false,
                pagePopupVisible: false
            });
        },
        closeSuborderFullRefundConfirmDialogAndBack() {
            this.closeSuborderFullRefundConfirmDialog();
            setTimeout(() => {
                (0, n.dy)();
            }, 600);
        },
        doCancelFullRefundSuborder: (0, n._)(function () {
            var that = this;
            var { orderSn: t, fullRefundSuborderList: r, refundList: a } = that;
            that.$showLoading();
            return (0, n.G)(
                (0, n.o)(
                    function () {
                        return (0, n.f)(
                            (0, n.jH)({
                                noErrorToast: true,
                                data: {
                                    parent_order_sn: t,
                                    cancel_list: (0, o.df)(r, a)
                                }
                            }),
                            function () {
                                that.$hideLoading();
                                that.$showToast({
                                    title: '操作成功'
                                });
                                that.closeSuborderFullRefundConfirmDialogAndBack();
                            }
                        );
                    },
                    function (t) {
                        that.$hideLoading();
                        that.$showToast({
                            title: t.errorMsg || '系统错误'
                        });
                        that.closeSuborderFullRefundConfirmDialog();
                        that.resetPageState();
                    }
                )
            );
        })
    }
);
(0, r.p)({
    pageProperties: o.dg,
    mixins: [a],
    data: {
        pageTitle: '仅退款',
        isDriving: true,
        orderSn: '',
        showCancelOrder: false,
        showCancelOrderIsAfterFullRefund: false,
        pagePopupVisible: false,
        fetched: false,
        refundDesc: '',
        selectedAll: false,
        orderItem: {},
        freightItem: {},
        afterSalesInfo: {},
        totalRefundAmount: 0,
        totalRefundAmountStr: 0,
        totalRefundPlatformDiscountAmount: 0,
        totalRefundPlatformDiscountAmountStr: 0,
        refundList: [],
        afterSalesRefundVisible: false,
        showRefundConfirm: false,
        fullRefundSuborderList: [],
        showSuborderFullRefundConfirmDialog: false,
        isCalculateFullRefund: false,
        referrerUserNo: '',
        canCancel: false,
        totalAvailableCancelNumber: 0,
        noAutoFillConfirm: false,
        hasVoucherUsed: false,
        SUB_ACTIVITY_TYPE: n.S
    },
    isCalculating: false,
    lockSubmit: false,
    ignoreRec: false,
    onSignIn() {
        var { can_cancel: e, order_sn: t } = this.$query;
        if (t) {
            var n = !!e;
            this.setData(
                {
                    canCancel: n,
                    orderSn: t,
                    pageTitle: n ? '取消商品并退款' : '仅退款'
                },
                () => {
                    this.init();
                }
            );
        }
    },
    move() {},
    init: (0, n._)(function () {
        var that = this;
        var { orderSn: t } = that;
        return (0, n.G)(
            (0, n.o)(function () {
                return (0, n.f)(
                    (0, o.c6)({
                        data: {
                            parentOrderSn: t
                        }
                    }),
                    function (t) {
                        that.initAfterSalesInfo(t);
                        that.initFreightItem(t);
                        that.initRefundGoodsList(t);
                    }
                );
            }, n.q)
        );
    }),
    resetPageState() {
        this.setData(
            {
                fetched: false,
                refundDesc: '',
                selectedAll: false,
                orderItem: {},
                freightItem: {},
                afterSalesInfo: {},
                totalRefundAmount: 0,
                totalRefundAmountStr: 0,
                totalRefundPlatformDiscountAmount: 0,
                totalRefundPlatformDiscountAmountStr: 0,
                refundList: [],
                afterSalesRefundVisible: false,
                showRefundConfirm: false,
                fullRefundSuborderList: [],
                showSuborderFullRefundConfirmDialog: false,
                isCalculateFullRefund: false,
                referrerUserNo: '',
                canCancel: false,
                totalAvailableCancelNumber: 0,
                noAutoFillConfirm: false,
                hasVoucherUsed: false
            },
            () => {
                this.init();
            }
        );
    },
    initRefundGoodsList(e) {
        var { canCancel: t } = this;
        var { subOrderList: n = [] } = e;
        var r = n.map(o.dh).map((e) => (e.refundableGoodsAmount || (e.disabled = true), t && !e.availableCancelNumber && (e.disabled = true), e));
        var a = r.reduce((e, t) => e + t.availableCancelNumber, 0);
        this.setData({
            fetched: true,
            refundList: r,
            totalAvailableCancelNumber: a
        });
    },
    initAfterSalesInfo: (0, n._)(function (e) {
        var that = this;
        var { parentOrderSn: a, referrerUserNo: i } = e;
        var u = 0;
        var s = '';
        var d = {};
        var l = true;
        var f = false;
        return (0, n.f)(
            that.$baseRequest(
                t(
                    t({}, n.fj),
                    {},
                    {
                        data: {
                            parentOrderSn: a,
                            afterSalesBizSn: a
                        }
                    }
                )
            ),
            function (n) {
                if (n && n.result) {
                    var a = n.result.applyExtension || {};
                    var c = n.result.afterSalesStatus;
                    var h = n.result.operationExtension;
                    var m = n.result.availableActionList || [];
                    if (5 === c && h && h.refundAmount) {
                        s = (0, o.di)(h.refundAmount);
                    }
                    if (a.refundAmount) {
                        u = (0, o.di)(a.refundAmount);
                    }
                    if (m.includes(o.b_.CAN_APPROVE_REFUND)) {
                        l = false;
                    }
                    if (2 !== c) {
                        f = true;
                    }
                    d = t(
                        t({}, a),
                        {},
                        {
                            operationTime: n.result.applyTime,
                            operatorNickName: e.nickName,
                            helpSellerSuggestRefundAmountStr: s
                        }
                    );
                }
                that.setData({
                    helpSellerSuggestRefundAmountStr: s,
                    applyRefundAmountStr: u,
                    orderItem: e,
                    afterSalesInfo: d,
                    referrerUserNo: i,
                    isDriving: l,
                    showAutoFillBtn: f
                });
            }
        );
    }),
    initFreightItem(e) {
        var { shippingAmount: t, serviceAmount: n, totalRefundShippingAmount: r = 0 } = e;
        var a = t || n;
        if (a) {
            var i = a - r;
            this.setData({
                freightItem: {
                    show: true,
                    selected: false,
                    disabled: a === r,
                    freightAmount: a,
                    canRefundAmount: i,
                    canRefundAmountStr: (0, o.di)(i),
                    refundAmount: r,
                    freightAmountStr: (0, o.di)(a),
                    refundAmountStr: (0, o.di)(r)
                }
            });
        }
    },
    getNeedRefundInfo(e) {
        var { filterRefundAmount: n = false, showGoodsName: r = false } = void 0 === e ? {} : e;
        var { refundList: o, freightItem: a, canCancel: i } = this;
        var u = o
            .filter((e) => e.selected)
            .map((e) =>
                t(
                    t(
                        {
                            subOrderSn: e.subOrderSn,
                            refundGoodsAmount: e.refundAmountValue
                        },
                        i
                            ? {
                                  alreadyCancelNumber: e.alreadyCancelNumber,
                                  cancelNumber: e.chooseNumber
                              }
                            : {}
                    ),
                    r
                        ? {
                              showGoodsName: e.showGoodsName
                          }
                        : {}
                )
            );
        if (n) {
            u = u.filter((e) => e.refundGoodsAmount > 0);
        }
        var s = false;
        if (a.show && a.selected) {
            s = true;
        }
        return {
            needRefundList: u,
            needRefundShippingFee: s
        };
    },
    updateSelectAllStatus() {
        var { refundList: e, freightItem: t } = this;
        var n = true;
        n = e.filter((e) => !e.disabled).every((e) => e.selected);
        if (t.show) {
            n = n && t.selected;
        }
        this.setData({
            selectedAll: n
        });
    },
    updateTotalAmount: (0, n.bV)(function (e) {
        if (void 0 === e) {
            e = true;
        }
        var { orderSn: t } = this;
        if (e) {
            this.updateSelectAllStatus();
        }
        var { needRefundList: r, needRefundShippingFee: a } = this.getNeedRefundInfo({
            filterRefundAmount: true
        });
        0 !== r.length || a
            ? ((this.isCalculating = true),
              (0, o.dj)({
                  data: {
                      parentOrderSn: t,
                      needRefundList: r,
                      needRefundShippingFee: a
                  }
              })
                  .then((e) => {
                      var {
                          totalRefundAmount: t,
                          totalRefundableAmount: n,
                          totalRefundPlatformDiscountAmount: r,
                          fullRefund: a,
                          refundSubList: i = []
                      } = (null == e ? void 0 : e.refundAmountInfo) || {};
                      this.setData({
                          totalRefundAmount: t,
                          totalRefundableAmount: n,
                          totalRefundAmountStr: (0, o.di)(t),
                          totalRefundPlatformDiscountAmount: r,
                          totalRefundPlatformDiscountAmountStr: (0, o.di)(r),
                          isCalculateFullRefund: a,
                          fullRefundSuborderList: i
                              .filter((e) => {
                                  var { realGoodsAmountFullRefund: t } = e;
                                  return t;
                              })
                              .map((e) => {
                                  var { orderSn: t } = e;
                                  return t;
                              }),
                          hasVoucherUsed: (null == e ? void 0 : e.hasVoucherUsed) || false
                      });
                      this.isCalculating = false;
                  })
                  .catch((e) => {
                      if (e) {
                          (0, n.h)({
                              title: e.errorMsg || '计算退款金额失败，请重试'
                          });
                      }
                      this.isCalculating = false;
                  }))
            : this.setData({
                  totalRefundAmount: 0,
                  totalRefundAmountStr: 0,
                  totalRefundPlatformDiscountAmount: 0,
                  totalRefundPlatformDiscountAmountStr: 0
              });
    }, 300),
    handleChangeGoods(t) {
        var { index: r, value: o } = (0, n.g)(t);
        this.setData(e({}, 'refundList[' + r + ']', o), () => {
            this.updateTotalAmount();
        });
    },
    handleSelectAll() {
        var { refundList: e, freightItem: t, selectedAll: n } = this;
        var r = !n;
        var a = e.map((e) => (e.disabled || ((e.selected = r), r || (e = (0, o.dh)(e))), e));
        if (t.show && !t.disabled) {
            t.selected = r;
        }
        this.setData(
            {
                refundList: a,
                freightItem: t,
                selectedAll: r
            },
            () => {
                this.updateTotalAmount(false);
            }
        );
    },
    handleSelectFreight() {
        var { freightItem: e } = this;
        e.disabled ||
            ((e.selected = !e.selected),
            this.setData(
                {
                    freightItem: e
                },
                () => {
                    this.updateTotalAmount();
                }
            ));
    },
    handleTextareaInput(e) {
        var t = (0, n.g)(e, 'value') || '';
        this.setData({
            refundDesc: t
        });
    },
    handleRefund() {
        if (!this.isCalculating) {
            var { totalRefundAmount: e } = this;
            var { needRefundList: t, needRefundShippingFee: r } = this.getNeedRefundInfo({
                showGoodsName: true
            });
            if (e) {
                if (0 !== t.length || r) {
                    var o = t.find((e) => !(e.refundGoodsAmount > 0));
                    o
                        ? this.$showToast({
                              title: o.showGoodsName + '退款金额必须大于0'
                          })
                        : (this.updateTotalAmount(),
                          this.setData({
                              showRefundConfirm: true,
                              pagePopupVisible: true
                          }));
                } else {
                    (0, n.h)({
                        title: '请选择退款项'
                    });
                }
            } else {
                (0, n.h)({
                    title: '请输入正确的退款金额'
                });
            }
        }
    },
    closeRefundConfirm() {
        this.setData({
            showRefundConfirm: false,
            pagePopupVisible: false
        });
    },
    doCancelOrder() {
        var { orderSn: e } = this;
        (0, n.jE)({
            data: {
                parent_order_sn: e
            }
        })
            .then(() => {
                this.$showToast({
                    title: '订单已取消'
                });
                this.closeCancelOrderDialog();
            })
            .catch(n.e);
    },
    closeCancelOrderDialog() {
        this.setData({
            showCancelOrder: false,
            showCancelOrderIsAfterFullRefund: false,
            pagePopupVisible: false
        });
        setTimeout(() => {
            this.finishBack();
        }, 1000);
    },
    submitSuccess() {
        this.closeRefundConfirm();
        var { canCancel: e, totalAvailableCancelNumber: t } = this;
        (0, n.h)({
            title: e ? '操作成功，商品已归还库存，退款将在3-5分钟退还团员账户' : '操作成功，商品退款将在3-5分钟退还团员账户'
        });
        !e && t
            ? setTimeout(() => {
                  this.toggleCancelOrder();
              }, 500)
            : setTimeout(() => {
                  this.finishBack();
              }, 1500);
    },
    toggleCancelOrder() {
        var { isCalculateFullRefund: e, fullRefundSuborderList: t, refundList: n, orderItem: r } = this;
        e && r.canVerify
            ? this.setData({
                  showCancelOrder: true,
                  showCancelOrderIsAfterFullRefund: e,
                  pagePopupVisible: true
              })
            : (0, o.dk)(t, n).length > 0
            ? this.setData({
                  showSuborderFullRefundConfirmDialog: true,
                  pagePopupVisible: true
              })
            : this.finishBack();
    },
    checkPurchaseOrder: (0, n._)(function () {
        var e = false;
        var that = this;
        var { orderSn: a, orderItem: i } = that;
        return (0, n.d)(
            function () {
                if (i.isSupplierGroup) {
                    return (0, n.f)(
                        that
                            .$baseRequest(
                                t(
                                    t({}, o.dl),
                                    {},
                                    {
                                        noErrorToast: true,
                                        data: {
                                            parentOrderSn: a
                                        }
                                    }
                                )
                            )
                            .catch(n.e),
                        function (t) {
                            if (!(0, n.k)(t, 'success')) {
                                e = true;
                                return false;
                            }
                            var o = (0, n.k)(t, 'result.canRefund');
                            return 0 === (0, n.k)(t, 'result.payStatus')
                                ? (0, n.f)(
                                      that.$showModal({
                                          title: '退款成功',
                                          content: '是否关闭采购订单？',
                                          showCancel: true,
                                          cancelText: '取消',
                                          confirmText: '去关闭'
                                      }),
                                      function (t) {
                                          if (t.confirm) {
                                              (0, n.dz)({
                                                  url: n.L.purchaseOrderDetail,
                                                  params: {
                                                      order_sn: a
                                                  }
                                              });
                                              e = true;
                                              return true;
                                          }
                                      }
                                  )
                                : (function () {
                                      if (o) {
                                          return (0, n.f)(
                                              that.$showModal({
                                                  title: '退款成功',
                                                  content: '是否向供应商申请退款',
                                                  showCancel: true,
                                                  cancelText: '暂不申请',
                                                  confirmText: '申请退款'
                                              }),
                                              function (t) {
                                                  if (t.confirm) {
                                                      (0, n.dz)({
                                                          url: n.L.purchaseApplyRefund,
                                                          params: {
                                                              order_sn: a
                                                          }
                                                      });
                                                      e = true;
                                                      return true;
                                                  }
                                              }
                                          );
                                      }
                                  })();
                        }
                    );
                }
            },
            function (t) {
                return !!e && t;
            }
        );
    }),
    finishBack: (0, n._)(function () {
        return (0, n.f)(this.checkPurchaseOrder(), function (e) {
            e ||
                setTimeout(() => {
                    (0, n.dy)();
                }, 500);
        });
    }),
    submit: (0, n._)(function () {
        var that = this;
        if (!that.lockSubmit) {
            that.lockSubmit = true;
            that.$showLoading();
            return (0, n.f)(that.doRefundGoods(), function (t) {
                if (!t.success) {
                    that.$hideLoading();
                    return void (that.lockSubmit = false);
                }
                that.lockSubmit = false;
                that.$hideLoading();
                that.submitSuccess();
            });
        }
    }),
    doRefundGoods: (0, n._)(function () {
        var that = this;
        var { isDriving: r, orderSn: a, refundDesc: i, referrerUserNo: u } = that;
        var { needRefundList: s, needRefundShippingFee: d } = that.getNeedRefundInfo();
        var l = {};
        var f = r ? o.dp : o.dq;
        var c = {
            parentOrderSn: a,
            needRefundList: s,
            needRefundShippingFee: d,
            operationDesc: i,
            ignoreRecommendCommissionRefund: that.ignoreRec
        };
        return (0, n.n)(
            (0, n.o)(
                function () {
                    return (0, n.f)(
                        that.$baseRequest(
                            t(
                                t({}, f),
                                {},
                                {
                                    noErrorToast: true,
                                    data: c
                                }
                            )
                        ),
                        function (e) {
                            if (e && e.success) {
                                l.success = true;
                            }
                        }
                    );
                },
                function (t) {
                    that.closeRefundConfirm();
                    that.$click({
                        page_el_sn: o.dm.FAIL_REASON_TRACK,
                        extParams: {
                            cancel_failed_reason: t.errorCode
                        }
                    });
                    var r = t.errorMsg || '系统错误';
                    t.errorCode === o.dn.REFERRER_NO_MONEY && u
                        ? that.handleContactReferer(r)
                        : t.errorCode === o.dn.ONLY_REC_NO_MONEY
                        ? that.handleRepeatRefund(r)
                        : t.errorCode === o.dn.NOT_ENOUGH_MONEY
                        ? that.needOfficialCustomer('您的可用余额不足导致退款失败，请用其它方式退款，或咨询官方客服')
                        : t.errorCode === o.dn.OVER_AFTER_LIMIT_TIME
                        ? that.needOfficialCustomer('该订单已超过可售后时间，请联系团员协商处理。若有其他疑问，可咨询官方客服')
                        : t.errorCode === o.dn.NEED_AUTO_CHARGE_MONEY || t.errorCode === o.dn.NEED_CHARGE_MONEY
                        ? that.handleChargeMoneyForAutoRefund(c, {
                              errorMsg: t.errorMsg,
                              errorCode: t.errorCode
                          })
                        : n.w.showModal({
                              content: r,
                              showCancel: false
                          });
                }
            ),
            function () {
                return l;
            }
        );
    }),
    handleRepeatRefund: (0, n._)(function (e) {
        var that = this;
        return (0, n.f)(
            that.$showModal({
                title: '是否确认退款',
                content: e,
                showCancel: true,
                cancelText: '联系TA',
                confirmText: '继续退款'
            }),
            function (e) {
                e.confirm ? ((that.ignoreRec = true), that.submit()) : that.goContactRefererUser();
            }
        );
    }),
    handleChargeMoneyForAutoRefund: (0, n._)(function (e, r) {
        var that = this;
        var { errorMsg: i, errorCode: u } = r;
        var s = u === o.dn.NEED_AUTO_CHARGE_MONEY ? '支付完成后系统自动进行退款操作' : '';
        var d = u === o.dn.NEED_AUTO_CHARGE_MONEY ? '确定支付并退款' : '';
        return (0, n.f)(
            that.$showModal({
                content: i,
                showCancel: true,
                cancelText: '取消',
                confirmText: '去支付'
            }),
            function (r) {
                return (function () {
                    if (r.confirm) {
                        that.$showLoading();
                        return (0, n.f)(
                            that
                                .$baseRequest({
                                    url: '/api/ktt_order/business/top_up/create_order_for_afs',
                                    $s: true,
                                    data: e
                                })
                                .catch(n.e),
                            function (e) {
                                that.$hideLoading();
                                if ((0, n.k)(e, 'result.top_up_order_sn')) {
                                    that.$eventChannel.cancel('chargeMoneyForRefund');
                                    that.$eventChannel.emitPromise('chargeMoneyForRefund', {
                                        refundChargeInfo: t(
                                            t({}, e.result),
                                            {},
                                            {
                                                chargeTips: s,
                                                chargeBtnText: d
                                            }
                                        )
                                    });
                                    (0, n.O)({
                                        url: n.L.rechargeFinance
                                    });
                                }
                            }
                        );
                    }
                })();
            }
        );
    }),
    needOfficialCustomer: (0, n._)(function (e) {
        return (0, n.f)(
            this.$showModal({
                content: e,
                showCancel: true,
                cancelText: '知道了',
                confirmText: '联系客服'
            }),
            function (e) {
                if (e.confirm) {
                    (0, n.es)();
                }
            }
        );
    }),
    handleContactReferer: (0, n._)(function (e) {
        var that = this;
        that.$impr({
            page_el_sn: o.dm.CONTACT_BTN
        });
        return (0, n.f)(
            that.$showModal({
                content: e,
                confirmText: '联系TA'
            }),
            function (e) {
                e.confirm
                    ? (that.$click({
                          page_el_sn: o.dm.CONTACT_BTN
                      }),
                      that.goContactRefererUser())
                    : that.$click({
                          page_el_sn: o.dm.CANCEL
                      });
            }
        );
    }),
    toggleAfterSaleDetail() {
        this.setData({
            afterSalesRefundVisible: !this.afterSalesRefundVisible
        });
    },
    goContactRefererUser() {
        var { referrerUserNo: e } = this;
        (0, n.Y)({
            toUserNo: e
        });
    },
    handleAutoFillRefund: (0, n._)(function () {
        var e = false;
        var that = this;
        that.$click({
            page_el_sn: o.dm.AUTO_FILL_APPLY
        });
        var r = that.canCancel ? '74' : '73';
        var a = false;
        try {
            a = !n.w.getStorageSync(r);
        } catch (e) {
            console.log('CatchClause', e);
            console.log('CatchClause', e);
        }
        return (0, n.d)(
            function () {
                if (a) {
                    return (0, n.f)(
                        that.$showModal({
                            id: 'autoFillConfirmModal'
                        }),
                        function (o) {
                            o.confirm ? that.noAutoFillConfirm && n.w.setStorageSync(r, true) : (e = true);
                        }
                    );
                }
            },
            function (n) {
                if (e) {
                    return n;
                }
                that.autoFillApplyAmount();
            }
        );
    }),
    autoFillApplyAmount() {
        var { refundList: e, afterSalesInfo: t } = this;
        var n = t.subExtensions || [];
        var r = e.map((e) => {
            var t = e.subOrderSn;
            var r = n.find((e) => e.orderSn === t);
            if (r) {
                e.selected = true;
                e.refundAmountValue = r.refundGoodsAmount;
                e.refundAmountInput = (0, o.di)(r.refundGoodsAmount);
            }
            return e;
        });
        this.setData(
            {
                refundList: r
            },
            () => {
                this.updateTotalAmount();
            }
        );
    },
    toggleCheckAutoFillConfirm() {
        this.setData({
            noAutoFillConfirm: !this.noAutoFillConfirm
        });
    },
    handleSupplyPurchase() {
        var { orderSn: e } = this;
        (0, n.O)({
            url: n.L.supplyPurchaseOrder,
            params: {
                parent_order_sn: e
            }
        });
    }
});
</script>
<style>
.be5 .gte {
    align-items: center;
    background: #fff9e4;
    color: #ff6722;
    display: flex;
    font-size: 26rpx;
    height: 70rpx;
    margin-bottom: 24rpx;
    padding: 0 32rpx;
}
.be5 .gtf {
    color: #151516;
    font-size: 28rpx;
    margin-bottom: 24rpx;
}
.be5 .gtf,
.be5 .gtf .gtg {
    background: #fff;
    position: relative;
}
.be5 .gtf .gtg {
    height: auto;
    line-height: 44rpx;
    padding: 24rpx 32rpx;
}
.be5 .gtf .gtg::after {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/424a.png.slim.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    content: '';
    height: 30rpx;
    margin-top: -15rpx;
    position: absolute;
    right: 32rpx;
    top: 50%;
    width: 28rpx;
}
.be5 .gtf .gtg.gth::after {
    transform: rotate(-180deg);
}
.be5 .gtf .gtg .gti {
    margin-right: 16rpx;
}
.be5 .gtf .gtg .gtj,
.be5 .gtf .gtg .gtj .b9y {
    align-items: center;
    display: flex;
}
.be5 .gtf .gtg .gtj .b9y {
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 4rpx;
    color: #58595b;
    font-size: 24rpx;
    height: 36rpx;
    line-height: 1;
    margin-left: 8rpx;
    padding: 0rpx 8rpx;
}
.be5 .gtf .gtk {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 32rpx 32rpx 24rpx;
}
.be5 .gtl {
    align-items: center;
    background: #fff;
    color: #151516;
    display: flex;
    height: 100rpx;
    margin-bottom: 24rpx;
    padding: 0 32rpx;
    width: 100%;
}
.be5 .gtl.b {
    opacity: 0.5;
}
.be5 .gtl .gtm {
    margin-right: 24rpx;
}
.be5 .gtl .gtn {
    flex: 1;
    font-size: 30rpx;
}
.be5 .gtl .gto {
    align-items: flex-end;
    display: flex;
    font-weight: 700;
    line-height: 1;
}
.be5 .gtl .gto .lj,
.be5 .gtl .gtp {
    font-size: 24rpx;
}
.be5 .gtl .gtp {
    color: #9c9c9c;
    margin-left: 8rpx;
}
.be5 .ggs {
    background-color: #fff;
    margin-bottom: 24rpx;
    padding: 32rpx;
}
.be5 .ggs .azl {
    color: #151516;
    font-size: 30rpx;
    margin-bottom: 24rpx;
}
.be5 .ggs .git {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 12rpx;
    min-height: 156rpx;
    padding: 18rpx 24rpx;
    position: relative;
}
.be5 .ggs .git .giu {
    bottom: 18rpx;
    color: #ccc;
    font-size: 28rpx;
    position: absolute;
    right: 24rpx;
}
.be5 .ggs .giv {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    min-height: 200rpx;
    width: 100%;
}
.be5 .gtq {
    background: #fff;
    bottom: 0;
    left: 0;
    position: fixed;
    right: 0;
    z-index: 10;
}
.be5 .d_w {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx 32rpx;
}
.be5 .d_w,
.be5 .d_w .c3w {
    align-items: center;
    display: flex;
}
.be5 .d_w .c3w {
    color: #58595b;
    flex: 1;
}
.be5 .d_w .c3w > text {
    margin-left: 12rpx;
}
.be5 .d_w .c3q {
    font-size: 28rpx;
    text-align: right;
}
.be5 .d_w .c3q .gtr {
    align-items: baseline;
    display: flex;
    line-height: 1;
}
.be5 .d_w .c3q .gtr .gts {
    color: #636466;
}
.be5 .d_w .c3q .gtr .fo5,
.be5 .d_w .c3q .gtr .ry {
    color: #ff6722;
    font-weight: 700;
}
.be5 .d_w .c3q .gtr .ry {
    font-size: 36rpx;
}
.be5 .d_w .c3q .gtt {
    color: #9c9c9c;
    font-size: 24rpx;
    margin-top: 8rpx;
}
.be5 .d_w .gtu {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-left: 24rpx;
    width: 234rpx;
}
.be5 .gtv {
    padding-top: 134rpx;
}
.gtw {
    padding: 40rpx;
}
.gtw .t {
    color: #151516;
    font-size: 34rpx;
    line-height: 46rpx;
}
.gtx {
    align-items: center;
    display: flex;
    justify-content: center;
    margin-top: 24rpx;
}
.gtx .a5- {
    color: #58595b;
    font-size: 28rpx;
    margin-left: 8rpx;
}
</style>
