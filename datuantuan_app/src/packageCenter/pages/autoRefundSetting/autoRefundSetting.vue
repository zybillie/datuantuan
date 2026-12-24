<template>
    <view>
        <r style="display: contents">
            <el usePlace title="自动退款设置"></el>
            <v class="ciu">
                <v class="cy0">
                    <v class="left">
                        <v class="t">自动退款功能</v>
                        <v class="dl">部分核销订单不支持自动退款</v>
                    </v>
                    <switch @tap="handleSwitch" :checked="open" color="#07C160" style="scale: 0.88"></switch>
                </v>
                <v class="cy0" v-if="open">
                    <v class="left">
                        <v class="t">自动退款订单最高金额</v>
                    </v>
                    <v class="v5">
                        <input
                            @blur="handleStandardBlur"
                            @input="L"
                            data-max="100"
                            data-path="amount"
                            data-type="price"
                            placeholder="100以下的金额"
                            placeholderClass="v4"
                            type="digit"
                            :value="amount"
                        />
                        <text class="v6">元</text>
                    </v>
                </v>
                <v class="cy0" v-if="open">
                    <v class="left">
                        <v class="t">申请售后超过时间设置</v>
                    </v>
                    <v class="v5">
                        <input @blur="BN" @input="BN" data-path="afterSaleApplyTimeOut" placeholder="1~24" placeholderClass="v4" type="number" :value="afterSaleApplyTimeOut" />
                        <text class="v6">小时</text>
                    </v>
                </v>
            </v>
            <v class="gr" v-if="open">
                <v class="hr">自动退款任务说明：</v>
                <v>1.订单金额不高于设置自动退款最高金额</v>
                <v>2.订单状态为已支付、未核销且未收货(如果订单部分核销或者已收货，也不做自动退款)</v>
                <v>3.申请类型为仅退款，且申请退款金额=订单实付金额</v>
                <v>4.跑任务时距离订单申请售后时间≥设置的申请售后超过时间</v>
                <v style="margin-top: 16rpx">
                    <text>若</text>
                    <text class="cy1">同时满足</text>
                    <text>以上条件，系统取消订单并全额退款</text>
                </v>
            </v>
            <v class="fe">
                <v @tap.native="handleConfirm" class="lm">确定</v>
                <t></t>
            </v>
            <i overDialog show @cancel="BL" @confirm="clickConfirmBtn" cancelText="取消" confirmText="确定" v-if="showConfirmModal">
                <v class="bpd">
                    <v class="bgt">
                        <a src="wx/5026"></a>
                        <text>团长须知</text>
                    </v>
                    <v class="cy2">
                        <text>
                            团长理解并同意，系统对符合条件的订单执行取消订单并退款，是基于团长的授权，订单取消并退款后，团长应立即停止处理该订单的备货、核销等工作，如因此与团员或第三方发生任何纠纷，由团长自行处理，并
                        </text>
                        <text class="cld">自行承担</text>
                        <text>相应的后果以及可能发生的任何损失，快团团对此不承担任何责任。</text>
                    </v>
                </v>
            </i>
        </r>
    </view>
</template>

<script>
var t = require('../../../@babel/runtime/a');
var e = require('../../../c');
var a = require('../../$/kq');
var n = require('../../c');
(0, e.f_)({
    pageProperties: n.a2,
    behaviors: [e.s],
    data: {
        open: false,
        amount: '',
        showConfirmModal: false,
        afterSaleApplyTimeOut: 12
    },
    methods: {
        onSignIn() {
            this.querySetting();
        },
        querySetting: (0, e._)(function () {
            var that = this;
            return (0, e.f)(
                (0, a.g)({
                    data: {
                        settingGroup: 27
                    }
                }).catch(e.e),
                function (a) {
                    var n = (0, e.k)(a || {}, 'result.autoRefundSetting.isAutoRefund');
                    var i = (0, e.k)(a || {}, 'result.autoRefundSetting.refundAmount') || 0;
                    var r = (0, e.k)(a || {}, 'result.autoRefundSetting.afterSaleApplyTimeOut') || 12;
                    that.s({
                        open: n,
                        amount: e.N.price(i, 100),
                        afterSaleApplyTimeOut: r
                    });
                }
            );
        }),
        handleSwitch() {
            var { open: t } = this;
            var e = {
                open: !t
            };
            if (e.open) {
                e.amount = '10';
            }
            this.s(e);
        },
        handleConfirm() {
            var { open: t, amount: a, afterSaleApplyTimeOut: n } = this;
            var i = new e.bN();
            if (t) {
                if (!a) {
                    return this.$showToast({
                        title: '请输入退款金额'
                    });
                }
                i.add('required', n, '请输入申请售后超过时间');
                i.add('onlyNumber', n, '申请售后超过时间只能是整数');
                i.add('maxValue', n, 24, '申请售后超过时间不能大于24');
                i.add('minValue', n, 1, '申请售后超过时间不能小于1');
                var r = i.validate();
                if (r) {
                    return void this.$showToast({
                        title: r
                    });
                }
                this.BL();
            } else {
                this.BM();
            }
        },
        BL() {
            this.s({
                showConfirmModal: !this.showConfirmModal
            });
        },
        BM: (0, e._)(function () {
            var that = this;
            var { open: a, amount: n, afterSaleApplyTimeOut: i } = that;
            var r = Math.round(100 * parseFloat(n));
            return (0, e.G)(
                (0, e.o)(
                    function () {
                        return (0, e.f)(
                            (0, e.ct)({
                                data: {
                                    autoRefundSetting: {
                                        isAutoRefund: a,
                                        refundAmount: a ? r : 0,
                                        afterSaleApplyTimeOut: i
                                    }
                                }
                            }),
                            function (a) {
                                return (0, e.D)(function () {
                                    if (a) {
                                        that.$showToast({
                                            title: '设置成功'
                                        });
                                        return (0, e.f)((0, e.cP)(1000), function () {
                                            (0, e.dy)();
                                        });
                                    }
                                });
                            }
                        );
                    },
                    function () {
                        that.$showToast({
                            title: '设置失败，请稍后重试'
                        });
                    }
                )
            );
        }),
        clickConfirmBtn() {
            this.BL();
            this.BM();
        },
        BN(a) {
            var { path: n, value: i } = (0, e.g)(a);
            this.s(t({}, '' + n, i));
        }
    }
});
</script>
<style>
.ciu {
    margin-bottom: 24rpx;
}
.ciu > v,
.ciu > view {
    position: relative;
}
.ciu > v:not(:last-of-type)::after,
.ciu > view:not(:last-of-type)::after {
    background-color: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    display: block;
    height: 1px;
    left: 32rpx;
    position: absolute;
    width: calc(100% - 32rpx);
}
.cy0 {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: 136rpx;
    justify-content: space-between;
    padding: 0 32rpx;
    width: 100%;
}
.cy0 .left .t {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
}
.cy0 .left .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 16rpx;
}
.v5 {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.12);
    border-radius: 8rpx;
    display: flex;
    flex: 0 0 auto;
    font-size: 28rpx;
    height: 64rpx;
    padding: 0 12rpx;
    width: 346rpx;
}
.v5:last-child {
    margin-right: 0;
}
.v5 .v6 {
    color: #58595b;
    flex-shrink: 0;
}
.v5 input {
    margin: 0 4rpx;
}
.fe {
    background-color: #fff;
    bottom: 0;
    padding: 24rpx;
    position: fixed;
    width: 100%;
    z-index: 10;
}
.fe .lm {
    align-items: center;
    background-color: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    width: 100%;
}
.gr {
    padding: 0 32rpx;
}
.gr .hr {
    margin-bottom: 10rpx;
}
.gr v,
.gr view {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 40rpx;
}
.cld,
.cy1 {
    color: #ff6722 !important;
}
.cld {
    font-weight: 700;
}
.bpd {
    flex-direction: column;
    margin-left: AUTO;
    margin-right: auto;
    width: 480rpx;
}
.bpd,
.bpd .bgt {
    align-items: center;
    display: flex;
}
.bpd .bgt {
    margin-bottom: 10rpx;
}
.bpd .bgt image {
    height: 42rpx;
    margin-right: 10rpx;
    width: 42rpx;
}
.bpd .bgt text {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
}
.bpd .cy2 text {
    color: #58595b;
    font-size: 30rpx;
    line-height: 42rpx;
    text-align: left;
}
</style>
