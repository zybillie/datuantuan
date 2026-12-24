<template>
    <view>
        <i @cancel="cancel" @confirm="confirm" cancelText="取消" confirmText="确认">
            <v class="yo">
                <v class="t">{{ selectTab === MENTION_RATE_TYPE.GOODS ? '设置所有商品的自提点佣金' : '设置所有自提点管理员佣金' }}</v>
                <v class="gn">
                    <input
                        @blur="Gw"
                        @input="inputChange"
                        class="gq"
                        cursorSpacing="250"
                        :placeholder="selectTab === MENTION_RATE_TYPE.GOODS ? '请输入商品的佣金比例' : '请输入给自提点管理员的佣金比例'"
                        placeholderClass="aam"
                        type="digit"
                        :value="rate"
                    />
                    <text>%</text>
                </v>
                <v class="dl">
                    <v class="hre">1. 交易服务费由你进行支付;</v>
                    <v class="hre">2. 用户支付成功后，你和自提点管理员立即收到货款和对应的佣金;</v>
                    <v class="hre">3. 如果发生退款，将连同你的货款和自提点管理员收到的佣金一起退还给用户;</v>
                </v>
            </v>
        </i>
    </view>
</template>

<script>
import __wtu_imp_i from '../../../../e/cl/b';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../c');
var i = require('../../../../c');
require('../../../../n/bh/a');
var a = /^\d+(\.\d{0,})?$/;
(0, i.p)({
    p: {
        rate: [0, ''],
        maxCommissionRate: [1, e.aD],
        selectTab: [1, e.bl.MENTION]
    },
    d: {
        MENTION_RATE_TYPE: e.bl
    },
    m: {
        inputChange(e) {
            var { value: i } = e.detail;
            this.s({
                rate: i
            });
        },
        Gw(e) {
            var i = e.detail.value;
            var a = this.Gx(i);
            this.s({
                rate: a
            });
        },
        cancel() {
            this.t('cancel');
        },
        Gx(e) {
            var { maxCommissionRate: t } = this;
            var r = 0;
            if (((e = e.trim().replace(/(\.)+/g, '.')) || 0 === e) && a.test(e)) {
                var s = e.split('');
                if (s.includes('.')) {
                    var n = s.indexOf('.');
                    r = +('' + +s.slice(0, n).join('') + s.slice(n, n + 2).join(''));
                } else {
                    r = +e;
                }
                if (r > t) {
                    r = t;
                    (0, i.h)({
                        title: '佣金比例最高不可超过' + t + '%',
                        icon: 'none'
                    });
                }
            }
            return r;
        },
        confirm() {
            var { rate: e } = this;
            var i = this.Gx(e);
            this.t('confirm', {
                rate: i
            });
        }
    }
});
</script>
<style>
.yo {
    margin-top: -14rpx;
}
.yo .t {
    color: #151516;
    font-size: 34rpx;
    font-weight: 500;
    line-height: 34rpx;
    margin-bottom: 48rpx;
}
.yo .gn {
    align-items: center;
    border-bottom: 2rpx solid #f5f5f5;
    display: flex;
    justify-content: space-between;
    line-height: 1;
    margin: 34rpx 48rpx 0;
    padding: 24rpx 0;
    text-align: left;
}
.yo .gn .gq {
    color: #ff6722;
    flex-grow: 1;
}
.yo .gn .aam {
    color: #9c9c9c;
    font-size: 30rpx;
    line-height: 30rpx;
}
.yo .gn text {
    color: #58595b;
}
.yo .dl {
    margin: 32rpx 44rpx -12rpx;
    text-align: left;
}
.yo .hre {
    color: rgba(0, 0, 0, 0.4);
    font-size: 26rpx;
    line-height: 40rpx;
}
</style>
