<template>
    <view>
        <p slow @close="close" :show="show" title="操作退款">
            <v class="ggl" slot="body">
                <scroll-view scrollY class="scroll-container">
                    <v class="ggm">
                        <v class="f12">
                            <v class="bfw">￥</v>
                            <input
                                @blur="checkSubsidyInfo"
                                @confirm="checkSubsidyInfo"
                                @focus="refundFocus"
                                @input="refundInputFun"
                                class="mz"
                                :placeholder="refundPlaceHolderText + (refundPlaceHolderCount ? refundPlaceHolderCount : '') + (refundPlaceHolderCount ? '元' : '')"
                                placeholderClass="c"
                                type="digit"
                                :value="refundInput"
                            />
                            <v @tap.native="selectAll" class="b-c" v-if="showSelectAllBtn">全部</v>
                        </v>
                        <v class="ggn">
                            <v class="ggq">{{ refundTips }}</v>
                            <v class="ggr" v-if="item.platformDiscountYuan > 0">
                                <text>其中退还团员</text>
                                <text v-if="calculateAmount">
                                    <text style="color: #151516">{{ calculateAmount }}元</text>
                                    现金
                                    <text v-if="calculateDiscount">,</text>
                                </text>
                                <text v-if="calculateDiscount">
                                    <text style="color: #151516">{{ calculateDiscount }}元</text>
                                    平台红包
                                </text>
                            </v>
                        </v>
                    </v>
                    <v class="ggs">
                        <v class="t">退款说明</v>
                        <f3
                            customInput
                            focus
                            @input="handleInputDesc"
                            :inputValue="refundDesc"
                            inputareaClass="ggt"
                            placeholder="选填，请填写您的退款说明"
                            placeholderStyle="color: #9c9c9c"
                        ></f3>
                    </v>
                    <v class="ggv">
                        <v class="a-k">
                            <eh canFold isB isRefund :item="item" :parentOrderSn="item.parentOrderSn" wrapClass="a-l"></eh>
                        </v>
                        <v class="ggw">
                            <v @tap.native="triggerOrderInfo" class="ggx">
                                <v class="go">明细</v>
                                <v :class="'aq2 ' + (showOrderInfo ? 'h4' : '')"></v>
                            </v>
                            <v class="ggy" v-if="showOrderInfo">
                                <v class="g5 ggz" v-if="item.platformDiscountYuan > 0">
                                    <text v-if="alreadyTotalAmount">已退：{{ alreadyTotalAmount }}元</text>
                                    <text v-if="leftTotalAmount">剩余可退：{{ leftTotalAmount }}元</text>
                                </v>
                                <v class="g5 ggz" v-else>
                                    <text>已退：{{ item.refundAmountStr }}元</text>
                                    <text>剩余可退：{{ item.canRefundAmountStr }}元</text>
                                </v>
                                <v class="g5">
                                    订单金额：{{ item.orderAmount }}元
                                    <text v-if="item.platformDiscountYuan > 0">，包含平台补贴{{ item.platformDiscountYuan }}元</text>
                                </v>
                                <v class="g5">商品总金额：{{ item.goodsAmount }}元</v>
                                <v class="g5" v-if="item.shippingAmountYuan > 0">运费：{{ item.shippingAmountYuan }}元</v>
                                <v class="g5" v-if="item.serviceAmountStr > 0">运费：{{ item.serviceAmountStr }}元</v>
                                <v class="g5" v-if="item.merchantDiscountYuan > 0">优惠：-{{ item.merchantDiscountYuan }}元</v>
                            </v>
                        </v>
                        <v class="gg0">
                            <v @tap.native="triggerGoodsInfo" class="gg1">
                                <v class="goods-text">商品信息</v>
                                <v :class="'aq2 ' + (showGoodsInfo ? 'h4' : '')"></v>
                            </v>
                            <v class="gg2" v-if="showGoodsInfo">
                                <v
                                    :class="'abe ' + (subOrder.cancelStatus === suborderCancelStatus.CANCELLED && 'ant')"
                                    v-for="(subOrder, index) in item.subOrderList"
                                    :key="index"
                                >
                                    <v class="gg3">
                                        <v class="d0">
                                            {{ subOrder.goodsName }}
                                            <text v-if="subOrder.goodsSpecification">({{ subOrder.goodsSpecification }})</text>
                                            <text class="ame">+{{ subOrder.goodsNumber }}件</text>
                                            <text class="gg4" v-if="item.aggregateStatus !== ORDER_STATUS.CANCEL && subOrder.alreadyCancelNumber">
                                                已取消
                                                <text v-if="subOrder.cancelStatus === suborderCancelStatus.PRESERVED">{{ subOrder.alreadyCancelNumber }}件</text>
                                            </text>
                                        </v>
                                        <v class="gg5">
                                            <v class="amount-lab">商品总额</v>
                                            <v class="g5">￥{{ subOrder.goodsAmountYuan }}</v>
                                        </v>
                                        <v class="gg5 f26" v-if="subOrder.merchantDiscountYuan > 0">
                                            <v class="amount-lab">优惠</v>
                                            <v class="g5">￥-{{ subOrder.merchantDiscountYuan }}</v>
                                        </v>
                                        <v class="gg5 f26" v-if="subOrder.platformDiscountYuan > 0">
                                            <v class="amount-lab">平台补贴</v>
                                            <v class="g5">￥{{ subOrder.platformDiscountYuan }}</v>
                                        </v>
                                    </v>

                                    <v class="gg6">
                                        <v class="rf">
                                            <v class="gg7">商品实收￥{{ subOrder.realPayAmountYuan }}(¥{{ subOrder.goodsPriceExcludeMerchantDiscountYuan }}/件)</v>
                                            <v class="bn5" v-if="subOrder.needVerificationNumber">
                                                待核销{{ subOrder.needVerificationNumber }}件，金额￥{{ subOrder.toVerificationAmountStr }}
                                            </v>
                                            <v class="bn5" v-else>已全部核销</v>
                                        </v>
                                    </v>
                                </v>
                            </v>
                        </v>
                    </v>
                </scroll-view>
                <v class="fe">
                    <v @tap.native="submit" :class="'lf ' + (canSubmit ? '' : 'b')">确认退款</v>
                    <t></t>
                </v>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../e/b7/c';
import __wtu_imp_t from '../../../e/b4/a/a';
import eh from '../../../mainAsy/a/b1';
import f3 from '../../$/de';
import __wtu_imp_a from '../../../e/bv/e';
var t = require('../../../@babel/runtime/w');
var e = require('../../../c');
var a = require('../../c');
export default {
    components: {
        p,
        t,
        eh,
        f3,
        a
    },
    data() {
        return {
            refundInput: '',
            canSubmit: false,
            alreadyTotalAmount: 0,
            leftTotalAmount: 0,
            calculateAmount: 0,
            calculateDiscount: 0,
            showSelectAllBtn: false,
            refundPlaceHolderText: '请输入退款金额',
            refundPlaceHolderCount: '',
            refundTips: '退款金额将从您的快团团账户余额中扣除',
            showOrderInfo: true,
            showGoodsInfo: true,
            suborderCancelStatus: e.d8,
            totalCanRefundCount: '',
            ORDER_STATUS: t({}, e.U),
            refundDesc: '',
            show: false,

            subOrder: {
                cancelStatus: '',
                goodsSpecification: '',
                goodsNumber: '',
                alreadyCancelNumber: '',
                goodsAmountYuan: '',
                merchantDiscountYuan: 0,
                platformDiscountYuan: 0,
                realPayAmountYuan: '',
                goodsPriceExcludeMerchantDiscountYuan: '',
                needVerificationNumber: '',
                toVerificationAmountStr: ''
            }
        };
    },
    props: {
        item: {
            type: Object,
            default: () => ({})
        }
    },
    mounted() {
        // 处理小程序 ready 生命周期
        this.$nextTick(() => this.ready());
    },
    methods: {
        ready() {
            this.init();
            this.checkSubsidyInfo({
                firstInit: true
            });
            this.setData({
                show: true
            });
        },

        close() {
            this.$emit('close', {
                detail: {}
            });
        },

        move() {},

        init() {
            this.initTotalCanRefundCount();
            this.initRefundTips();
        },

        selectAll() {
            var { refundPlaceHolderCount: t } = this;
            this.setData(
                {
                    refundInput: t
                },
                () => {
                    this.checkSubsidyInfo();
                }
            );
        },

        initTotalCanRefundCount() {
            var { item: t, leftTotalAmount: e } = this;
            this.setData({
                totalCanRefundCount: t.platformDiscountYuan > 0 ? e : t.canRefundAmountStr
            });
        },

        initRefundTips() {
            var { item: t } = this;
            if (t.isHelpSellOrder) {
                this.setData({
                    refundTips: '退款金额将从您和其他分佣方的快团团账户余额中按各自比例扣除'
                });
            }
        },

        triggerOrderInfo() {
            var { showOrderInfo: t } = this;
            this.setData({
                showOrderInfo: !t
            });
        },

        triggerGoodsInfo() {
            var { showGoodsInfo: t } = this;
            this.setData({
                showGoodsInfo: !t
            });
        },

        refundInputFun(t) {
            var e = t.detail.value;
            this.setData({
                refundInput: e
            });
        },

        refundFocus() {
            this.setData({
                canSubmit: false
            });
        },

        checkSubsidyInfo: (0, e.t)(
            (0, e._)(function (t) {
                var { firstInit: n } = void 0 === t ? {} : t;
                var that = this;
                that.setData({
                    canSubmit: true
                });
                if (!n) {
                    var u = that.validate();
                    if (u) {
                        return void (0, e.h)({
                            title: u,
                            icon: 'none'
                        });
                    }
                }
                var { item: o } = that;
                if (!(o.platformDiscountYuan <= 0)) {
                    var { refundInput: i, refundPlaceHolderCount: s } = that;
                    var { parentOrderSn: d } = o;
                    var l = Math.round(100 * parseFloat(i || s, 10));
                    return (0, e.f)(
                        (0, a.e)({
                            data: {
                                parent_order_sn: d,
                                approve_amount: l || 0
                            }
                        }),
                        function (t) {
                            var a = t.result || {};
                            var { alreadyTotalAmount: n = 0, calculateAmount: u = 0, calculateDiscount: o = 0, leftTotalAmount: i = 0 } = a;
                            that.setData({
                                alreadyTotalAmount: e.N.price(n, 100),
                                leftTotalAmount: e.N.price(i, 100),
                                calculateAmount: e.N.price(u, 100),
                                calculateDiscount: e.N.price(o, 100),
                                totalCanRefundCount: e.N.price(i, 100)
                            });
                        }
                    );
                }
            })
        ),

        getCanRefundAmount() {
            var { leftTotalAmount: t } = this;
            var { canRefundAmount: e, platformDiscountYuan: a } = this.item;
            return a > 0 ? Math.round(100 * parseFloat(t, 10)) : e;
        },

        submit: (0, e.t)(
            (0, e._)(function () {
                var that = this;
                if (that.canSubmit) {
                    var n = that.validate();
                    var r = {};
                    if (!n) {
                        var { refundInput: u, item: o, refundDesc: i } = that;
                        var { parentOrderSn: s } = o;
                        var d = Math.round(100 * parseFloat(u, 10));
                        var l = that.getCanRefundAmount();
                        return (0, e.f)(
                            (0, a.h)({
                                data: {
                                    parentOrderSn: s,
                                    refundAmount: d,
                                    operationDesc: i
                                }
                            }),
                            function (a) {
                                a.success
                                    ? ((0, e.h)({
                                          title: '同意退款，待供货团长处理',
                                          icon: 'none'
                                      }),
                                      (r = {
                                          success: true,
                                          approveRefund: d,
                                          isFullRefund: l === d
                                      }),
                                      that.$emit('onDrivingRefund', {
                                          detail: r
                                      }))
                                    : that.$emit('close');
                            }
                        );
                    }
                    (0, e.h)({
                        title: n,
                        icon: 'none'
                    });
                }
            }),
            2000
        ),

        validate() {
            var t = '';
            var { refundInputFun: e, leftTotalAmount: a } = this;
            var { canRefundAmountStr: n } = this.item;
            var r = e.split('.');
            var u = r.length > 2 || (r[0].length > 1 && 0 === r[0].indexOf('0'));
            if (!/^[0-9]+([.]{1}[0-9]{0,2}){0,1}$/.test(parseFloat(e, 10)) || parseFloat(e, 10) < 0.01 || u) {
                return '请输入正确的金额数';
            }
            var o = Math.round(100 * parseFloat(e, 10));
            var i = Math.round(100 * parseFloat(a || n, 10));
            return o > i ? ((t = '退款金额只能在0-' + n + '元之间'), this.setMaxCanRefund(i), t) : t;
        },

        setMaxCanRefund(t) {
            this.setData({
                refundInput: e.N.price(t, 100) || ''
            });
        },

        handleInputDesc(t) {
            var e = t.detail.value;
            this.setData({
                refundDesc: e
            });
        }
    },
    created: function () {}
};
</script>
<style>
.ggl {
    background: #fff;
    overflow: hidden;
    width: 100%;
}
.ggl .scroll-container {
    background: #f0f0f0;
    max-height: 50vh;
    min-height: 30vh;
    padding-bottom: 24rpx;
}
.ggm {
    background-color: #fff;
    line-height: 1;
    margin-bottom: 16rpx;
    padding: 0 32rpx;
}
.ggm .f12 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 128rpx;
}
.ggm .f12 .bfw {
    color: #000;
    font-size: 40rpx;
    margin-right: 8rpx;
}
.ggm .f12 .mz {
    color: #000;
    flex: 1;
    font-size: 36rpx;
}
.ggm .f12 .b-c {
    color: #07c160;
    font-size: 30rpx;
    padding: 4rpx 0 4rpx 4rpx;
}
.ggm .ggn {
    padding-bottom: 32rpx;
    padding-top: 24rpx;
}
.ggm .ggn .ggq {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
}
.ggm .ggn .ggr {
    color: #58595b;
    font-size: 24rpx;
    margin-top: 16rpx;
}
.ggs {
    align-items: center;
    background-color: #fff;
    display: flex;
    font-size: 30rpx;
    height: 96rpx;
    line-height: 32rpx;
    margin-bottom: 16rpx;
    padding: 0 32rpx;
}
.ggs .t {
    color: #151516;
    flex-shrink: 0;
    margin-right: 24rpx;
}
.ggs .ggt {
    flex-grow: 1;
    min-width: 500rpx;
}
.ggv {
    background-color: #fff;
    margin-bottom: 24rpx;
}
.aq2 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c4ce.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 36rpx;
    transform: rotate(180deg);
    width: 36rpx;
}
.aq2.h4 {
    transform: rotate(0deg);
}
.a-k .a-l {
    background-color: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.ggw {
    line-height: 1;
}
.ggw .ggx {
    align-items: center;
    color: rgba(0, 0, 0, 0.8);
    display: flex;
    font-size: 32rpx;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.ggw .ggx,
.ggw .ggy {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.ggw .ggy {
    padding: 32rpx;
}
.ggw .ggy .g5 {
    color: #58595b;
    font-size: 28rpx;
    margin-bottom: 16rpx;
}
.ggw .ggy .ggz {
    color: #151516;
    font-size: 30rpx;
}
.gg0 {
    line-height: 1;
}
.gg0 .gg1 {
    align-items: center;
    color: rgba(0, 0, 0, 0.8);
    display: flex;
    font-size: 32rpx;
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.gg0 .gg2 {
    border-bottom: 2rpx solid #ebebeb;
    padding: 0 32rpx 16rpx;
}
.abe {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    color: #151516;
    font-size: 28rpx;
    line-height: 1;
    margin-bottom: 16rpx;
    width: 100%;
}
.abe.ant text,
.abe.ant v,
.abe.ant view {
    color: #9c9c9c !important;
}
.abe .gg3 {
    padding: 32rpx;
}
.abe .d0 {
    line-height: 40rpx;
    margin-bottom: 26rpx;
    word-break: break-all;
}
.abe .gg4,
.abe .gg5 {
    color: #9c9c9c;
}
.abe .gg5 {
    display: flex;
    justify-content: space-between;
    line-height: 1;
}
.abe .gg5.f26 {
    margin-top: 16rpx;
}
.abe .gg6 {
    padding-left: 32rpx;
}
.abe .rf {
    border-top: 2rpx solid #ebebeb;
    padding: 32rpx;
    text-align: right;
}
.abe .rf .bn5 {
    color: #9c9c9c;
    margin-left: 12rpx;
}
.abe .rf .gg7 {
    color: #151516;
    padding-bottom: 16rpx;
}
.c {
    color: #c2c2c2;
}
.fe {
    background-color: #fff;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx;
}
.fe .lf {
    align-items: center;
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 36rpx;
    height: 90rpx;
    justify-content: center;
}
.fe .b {
    background-color: #9c9c9c;
}
</style>
