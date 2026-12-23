<template>
    <view>
        <p slow useCustomClose :customIndex="customIndex" :show="show" :showClose="false">
            <v class="aw2" slot="body">
                <v class="bq8"></v>
                <v class="t">风险提醒</v>
                <v class="ah-">
                    你正在支付一笔金额为
                    <text class="bq9">¥{{ totalAmountYuan }}</text>
                    的交易，谨防不法分子以低价内购、虚假返利等名义实施诈骗造成你的资金损失。请确认是否继续支付。
                </v>
                <v class="bq_">
                    <v @tap.native="cancel" class="btn _">取消支付</v>
                    <v @tap.native="confirm" class="btn aa">继续支付</v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../e/b7/c';
import __wtu_imp_t from '../../e/b4/a/a';
import a from '../../e/bv/e';
var e = require('../../@babel/runtime/a');
var t = require('../../c');
(0, t.p)({
    p: {
        totalAmountYuan: [0, '']
    },
    d: {
        show: false,
        customIndex: {
            'z-index': 9999
        }
    },
    eventId: '',
    m: {
        showPanel() {
            this.s({
                show: true
            });
            this.eventId = 'riskBigAmountPanel_' + (0, t.bO)();
            return new Promise((n) => {
                t.J.listenOnce(this.eventId, (t) => {
                    this.eventId = '';
                    this.s({
                        show: false
                    });
                    n(e({}, t, true));
                });
            });
        },
        confirm() {
            this.l9('confirm');
        },
        cancel() {
            this.l9('cancel');
        },
        l9(e) {
            if (this.eventId) {
                t.J.triggerOnce(this.eventId, e);
            }
        }
    }
});
</script>
<style>
.aw2 {
    align-items: center;
    background: #fff;
    display: flex;
    flex-direction: column;
    padding: 80rpx 70rpx 110rpx;
    text-align: center;
}
.aw2 .bq8 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/fca6.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 96rpx;
    width: 96rpx;
}
.aw2 .t {
    color: #151516;
    font-size: 40rpx;
    font-weight: 700;
    line-height: 1;
    margin-top: 32rpx;
}
.aw2 .ah- {
    color: #151516;
    font-size: 34rpx;
    line-height: 46rpx;
    margin-top: 40rpx;
}
.aw2 .ah- .bq9 {
    color: #ff6722;
    font-weight: 700;
}
.aw2 .bq_ {
    align-items: center;
    display: flex;
    margin-top: 80rpx;
}
.aw2 .bq_ .btn {
    border-radius: 8rpx;
    font-size: 32rpx;
    height: 80rpx;
    line-height: 80rpx;
    width: 228rpx;
}
.aw2 .bq_ .btn._ {
    background-color: rgba(0, 0, 0, 0.08);
    color: var(--theme-color-green, #07c160);
}
.aw2 .bq_ .btn.aa {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
    margin-left: 32rpx;
}
</style>
