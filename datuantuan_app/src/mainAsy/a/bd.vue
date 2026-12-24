<template>
    <view>
        <!-- template对应的原始代码，为保证正常显示，已对其进行隐藏。 -->
        <block name="orderInfo" v-if="false">
            <v class="a6i">
                <v class="ek">{{ fmtOrderInfo.activityTitle }}</v>
                <v class="abd">
                    <v class="abe" v-for="(item, index) in fmtOrderInfo.subOrderList" :key="index">
                        <v class="fj">
                            <g externalClass="m4" mode="aspectFill" resizeWidth="76" :src="item.thumbUrl"></g>
                        </v>

                        <v class="a57">
                            <v class="a6j">
                                <v class="d0">{{ item.goodsName }}</v>
                                <v class="qb">¥{{ item.goodsAmountYuan }}</v>
                            </v>
                            <v class="ame">共{{ item.goodsNumber }}件</v>
                        </v>
                    </v>
                </v>
                <v class="fl"></v>
                <v class="a6k">
                    <v class="a6l">{{ fmtOrderInfo.confirmAtStr }}</v>
                    <v class="ara">共{{ fmtOrderInfo.goodsNumber }}件</v>
                    <v class="avi">实收：¥{{ fmtOrderInfo.orderAmountYuan }}</v>
                </v>
            </v>
        </block>
        <c overHeader @close="close" closeType="inner" v-if="show">
            <v class="ak3">
                <v class="t">
                    <v class="a6g"></v>
                    订单收货确认
                </v>
                <e useNew @onImpr="tX($event, { orderSn: fmtOrderInfo.parentOrderSn })" :data-order-sn="fmtOrderInfo.parentOrderSn">
                    <v class="a6h">
                        <!-- parse <template is="orderInfo" :data="{orderInfo:fmtOrderInfo}" v-if="fmtOrderInfo.subOrderList.length<=2"></template> -->
                        <block name="orderInfo" v-if="fmtOrderInfo.subOrderList.length <= 2">
                            <v class="a6i">
                                <v class="ek">{{ fmtOrderInfo.activityTitle }}</v>
                                <v class="abd">
                                    <v class="abe" v-for="(item, index) in fmtOrderInfo.subOrderList" :key="index">
                                        <v class="fj">
                                            <g externalClass="m4" mode="aspectFill" resizeWidth="76" :src="item.thumbUrl"></g>
                                        </v>

                                        <v class="a57">
                                            <v class="a6j">
                                                <v class="d0">{{ item.goodsName }}</v>
                                                <v class="qb">¥{{ item.goodsAmountYuan }}</v>
                                            </v>
                                            <v class="ame">共{{ item.goodsNumber }}件</v>
                                        </v>
                                    </v>
                                </v>
                                <v class="fl"></v>
                                <v class="a6k">
                                    <v class="a6l">{{ fmtOrderInfo.confirmAtStr }}</v>
                                    <v class="ara">共{{ fmtOrderInfo.goodsNumber }}件</v>
                                    <v class="avi">实收：¥{{ fmtOrderInfo.orderAmountYuan }}</v>
                                </v>
                            </v>
                        </block>
                        <scroll-view scrollY class="scroll-container" v-else>
                            <!-- parse <template is="orderInfo" :data="{orderInfo:fmtOrderInfo}"></template> -->
                            <block name="orderInfo" v-if="false">
                                <v class="a6i">
                                    <v class="ek">{{ fmtOrderInfo.activityTitle }}</v>
                                    <v class="abd">
                                        <v class="abe" v-for="(item, index) in fmtOrderInfo.subOrderList" :key="index">
                                            <v class="fj">
                                                <g externalClass="m4" mode="aspectFill" resizeWidth="76" :src="item.thumbUrl"></g>
                                            </v>

                                            <v class="a57">
                                                <v class="a6j">
                                                    <v class="d0">{{ item.goodsName }}</v>
                                                    <v class="qb">¥{{ item.goodsAmountYuan }}</v>
                                                </v>
                                                <v class="ame">共{{ item.goodsNumber }}件</v>
                                            </v>
                                        </v>
                                    </v>
                                    <v class="fl"></v>
                                    <v class="a6k">
                                        <v class="a6l">{{ fmtOrderInfo.confirmAtStr }}</v>
                                        <v class="ara">共{{ fmtOrderInfo.goodsNumber }}件</v>
                                        <v class="avi">实收：¥{{ fmtOrderInfo.orderAmountYuan }}</v>
                                    </v>
                                </v>
                            </block>
                        </scroll-view>
                    </v>
                    <v class="a6m">此订单是否已成功兑换会员权益？</v>
                    <v class="a6n">
                        <v @tap.native="handleSelect($event, { val: item.val })" class="a6o" :data-val="item.val" v-for="(item, index) in OPTIONS" :key="index">
                            <m :height="30" :select="selectedVal === item.val" :width="30"></m>

                            <v class="dl">{{ item.desc }}</v>
                        </v>
                    </v>
                </e>
                <e useNew :log="fmtOrderInfo.submitBtn">
                    <v @tap.native.stop.prevent="handleSubmit" :class="'lf ' + (!selectedVal ? 'b' : '')">提交</v>
                </e>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import g from '../../e/bz/d';
import m from '../../e/b4/c/a';
import __wtu_imp_e from '../../e/b1/b';
import a from '../../e/bv/e';
var e = require('../../@babel/runtime/w');
var t = require('../../c');
var r = {
    url: '/api/ktt_order/customer/survey/received_order_submit',
    $c: true,
    $s: true
};
(0, t.p)({
    p: {
        orderData: [3, {}]
    },
    d: {
        show: false,
        fmtOrderInfo: {},
        selectedVal: null,
        OPTIONS: [
            {
                val: 1,
                desc: '我已获得会员权益，并能正常使用'
            },
            {
                val: 2,
                desc: '我未获得团购承诺的会员权益'
            }
        ]
    },
    submiting: false,
    lifetimes: {
        attached() {
            this.handleSubmit = (0, t.bM)(this.handleSubmit);
            this.t('onConfirmCommonToast');
            this.initData();
        }
    },
    m: {
        close() {
            this.t('close');
        },
        initData() {
            var e;
            var r;
            var { orderData: i } = this;
            if ((null == i ? void 0 : i.parentOrderSn) && (null === (e = null == i ? void 0 : i.orderGoodsList) || void 0 === e ? void 0 : e.length)) {
                this.s({
                    show: true,
                    fmtOrderInfo:
                        ((r = i),
                        {
                            activityTitle: (null == r ? void 0 : r.activityTitle) || '',
                            goodsNumber: (null == r ? void 0 : r.goodsNumber) || 0,
                            parentOrderSn: (null == r ? void 0 : r.parentOrderSn) || '',
                            orderAmountYuan: t.N.price(null == r ? void 0 : r.parentGoodsAmount, 100),
                            confirmAtStr: t.N.formatTime(null == r ? void 0 : r.fulfillTime, 'YYYY/MM/dd hh:mm'),
                            subOrderList: ((null == r ? void 0 : r.orderGoodsList) || []).map((e) => ({
                                goodsName: e.goodsName || '',
                                goodsNumber: e.skuNumber || 0,
                                thumbUrl: e.thumbUrl || (0, t.ed)(),
                                goodsAmountYuan: t.N.price(e.goodsAmount, 100)
                            }))
                        })
                });
            }
        },
        handleSelect(e) {
            var r;
            var { val: i } = (0, t.g)(e);
            this.$click({
                page_el_sn: 8568943,
                extParams: {
                    order_sn: null === (r = this.fmtOrderInfo) || void 0 === r ? void 0 : r.parentOrderSn,
                    operation_type: i
                }
            });
            if (this.selectedVal !== i) {
                this.s({
                    selectedVal: i
                });
            }
        },
        handleSubmit: (0, t._)(function () {
            var that = this;
            var { fmtOrderInfo: o, selectedVal: a } = that;
            that.$click({
                page_el_sn: 8568839,
                extParams: {
                    order_operation: JSON.stringify({
                        order_sn: o.parentOrderSn,
                        operation_type: a
                    })
                }
            });
            if (a) {
                if (!that.submiting) {
                    that.submiting = true;
                    that.$showLoading({
                        mask: true
                    });
                    return (0, t.f)(
                        that
                            .$baseRequest(
                                e(
                                    e({}, r),
                                    {},
                                    {
                                        noErrorToast: true,
                                        data: {
                                            orderEvaluationList: [
                                                {
                                                    parentOrderSn: o.parentOrderSn || '',
                                                    evaluationResult: a
                                                }
                                            ],
                                            confirmType: 2
                                        }
                                    }
                                )
                            )
                            .catch(() => {}),
                        function () {
                            that.$hideLoading();
                            that.submiting = false;
                            return (0, t.f)(
                                (0, t.aj)({
                                    title: '提交成功'
                                }),
                                function () {
                                    that.close();
                                }
                            );
                        }
                    );
                }
            } else {
                that.$showToast({
                    title: '尚未选择，暂不可提交'
                });
            }
        }),
        tX(e) {
            var { orderSn: r } = (0, t.g)(e);
            this.$impr({
                page_el_sn: 8568837,
                extParams: {
                    order_sn: r
                }
            });
        }
    }
});
</script>
<style>
.ak3 {
    background-color: #fff;
    border-radius: 16rpx;
    padding: 40rpx;
    width: 580rpx;
}
.ak3 .t {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 34rpx;
    font-weight: 700;
    justify-content: center;
    line-height: 46rpx;
}
.ak3 .t .a6g {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/8746.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 42rpx;
    margin-right: 8rpx;
    width: 42rpx;
}
.ak3 .a6h {
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 12rpx;
    margin-top: 32rpx;
    padding: 24rpx 0;
}
.ak3 .a6h .scroll-container {
    height: 308rpx;
    width: 100%;
}
.ak3 .a6h .a6i {
    padding: 0 24rpx;
}
.ak3 .a6h .a6i .ek {
    color: #151516;
    font-size: 26rpx;
    font-weight: 700;
    line-height: 34rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ak3 .a6h .a6i .abd {
    margin-top: 24rpx;
}
.ak3 .a6h .a6i .abd .abe {
    display: flex;
}
.ak3 .a6h .a6i .abd .abe:not(:first-child) {
    margin-top: 20rpx;
}
.ak3 .a6h .a6i .abd .abe .fj {
    border-radius: 8rpx;
    flex-shrink: 0;
    height: 76rpx;
    margin-right: 20rpx;
    overflow: hidden;
    width: 76rpx;
}
.ak3 .a6h .a6i .abd .abe .fj .m4 {
    height: 100%;
    width: 100%;
}
.ak3 .a6h .a6i .abd .abe .a57 {
    flex-grow: 1;
    overflow: hidden;
}
.ak3 .a6h .a6i .abd .abe .a57 .a6j {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 26rpx;
    line-height: 36rpx;
}
.ak3 .a6h .a6i .abd .abe .a57 .a6j .d0 {
    flex-grow: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ak3 .a6h .a6i .abd .abe .a57 .a6j .qb {
    flex-shrink: 0;
    margin-left: 32rpx;
}
.ak3 .a6h .a6i .abd .abe .a57 .ame {
    color: #58595b;
    font-size: 24rpx;
    line-height: 1;
    margin-top: 12rpx;
}
.ak3 .a6h .a6i .fl {
    background-color: rgba(0, 0, 0, 0.03);
    height: 1px;
    margin-top: 24rpx;
    width: 100%;
}
.ak3 .a6h .a6i .a6k {
    align-items: center;
    display: flex;
    margin-top: 24rpx;
    white-space: nowrap;
}
.ak3 .a6h .a6i .a6k .a6l {
    color: #a6a6a6;
    flex-grow: 1;
    flex-shrink: 0;
    font-size: 24rpx;
    line-height: 1;
}
.ak3 .a6h .a6i .a6k .ara {
    color: #58595b;
    flex-shrink: 0;
    font-size: 26rpx;
    line-height: 28rpx;
    margin-right: 8rpx;
}
.ak3 .a6h .a6i .a6k .avi {
    color: #151516;
    flex-shrink: 0;
    font-size: 26rpx;
    line-height: 28rpx;
}
.ak3 .a6m {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 30rpx;
    font-weight: 700;
    line-height: 1;
    margin-top: 32rpx;
}
.ak3 .a6m:before {
    background-color: #07c160;
    border-radius: 4rpx;
    content: '';
    height: 26rpx;
    margin-bottom: 2rpx;
    margin-right: 16rpx;
    width: 6rpx;
}
.ak3 .a6n {
    margin-top: 28rpx;
}
.ak3 .a6n .a6o {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.16);
    border-radius: 8rpx;
    display: flex;
    height: 74rpx;
    padding-left: 24rpx;
}
.ak3 .a6n .a6o:not(:last-child) {
    margin-bottom: 20rpx;
}
.ak3 .a6n .a6o .dl {
    color: #151516;
    font-size: 26rpx;
    margin-left: 20rpx;
}
.ak3 .lf {
    align-items: center;
    background-color: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 40rpx;
    width: 100%;
}
.ak3 .lf.b {
    opacity: 0.3;
}
@import '@/mainAsy/a/bd.css';
</style>
