<template>
    <view>
        <r style="display: contents">
            <el usePlace title="微信支付"></el>
            <v class="gp" :style="'opacity: ' + (payStatus === 'success' ? 1 : 0)"></v>
            <v class="t">{{ payStatus === 'success' ? '支付成功' : '正在支付' }}</v>
        </r>
    </view>
</template>

<script>
var e = require('../../@babel/runtime/w');
var t = require('../$/a5');
var s = require('../../c');
(0, t.p)({
    pageProperties: {
        page_sn: '104610',
        page_name: 'sms_payment_result'
    },
    data: {
        payStatus: 'init'
    },
    onPay() {
        uni.requestPayment(
            e(
                e({}, this.prePayRes),
                {},
                {
                    success: (e) => {
                        this.setData(
                            {
                                payStatus: 'success'
                            },
                            () => {
                                this.doBack();
                            }
                        );
                    },
                    fail: (e) => {
                        (0, s.aJ)({
                            name: 'requestPayment fail',
                            msg: JSON.stringify(e)
                        });
                        this.$showToast({
                            title: '支付失败，请重试'
                        });
                        this.doBack();
                        this.setData({
                            payStatus: 'fail'
                        });
                    },
                    complete: (e) => {
                        this.$eventChannel.emit(271, {
                            success: 'requestPayment:ok' === e.errMsg,
                            prePayType: this.prePayType,
                            result: e
                        });
                    }
                }
            )
        );
    },
    onLoad() {
        var e = this.$query.pre_pay_result || '';
        var t = this.$query.pre_pay_type || '';
        this.prePayType = +t;
        try {
            this.prePayRes = JSON.parse(e);
            if (1 === this.prePayType) {
                this.prePayRes = this.prePayRes.data || {};
            }
            this.onPay();
        } catch (e) {
            console.log('CatchClause', e);
            console.log('CatchClause', e);
            this.$showToast({
                title: '参数错误，请重试'
            });
            this.doBack();
        }
    },
    doBack() {
        setTimeout(() => {
            (0, s.dy)();
        }, 1000);
    }
});
</script>
<style>
page {
    background-color: #fff;
}
.gp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/a367.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 108rpx;
    margin: 72rpx auto 0;
    width: 108rpx;
}
.t {
    color: #151516;
    font-size: 52rpx;
    margin-top: 78rpx;
    text-align: center;
}
</style>
