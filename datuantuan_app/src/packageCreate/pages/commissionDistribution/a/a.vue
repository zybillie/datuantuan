<template>
    <view>
        <i @cancel="cancel" @confirm="confirm" cancelText="取消" confirmText="确认">
            <v class="yo">
                <v class="t">批量设置供货价</v>
                <v class="gn">
                    <input @blur="Gw" @input="inputChange" placeholder="请输入给团长的供货价" placeholderClass="aam" type="digit" :value="commissionCostPriceYuan" />
                    <text>元</text>
                </v>
            </v>
        </i>
    </view>
</template>

<script>
import __wtu_imp_i from '../../../../e/cl/b';
import a from '../../../../e/bv/e';
var i = require('../../../../c');
(0, i.p)({
    d: {
        commissionCostPriceYuan: ''
    },
    m: {
        inputChange(i) {
            var { value: s } = i.detail;
            this.s({
                commissionCostPriceYuan: s
            });
        },
        Gw(i) {
            var s = i.detail.value;
            var t = this.Gx(s);
            this.s({
                commissionCostPriceYuan: t
            });
        },
        cancel() {
            this.t('cancel');
        },
        Gx: (s) => i.N.price(100 * s, 100),
        confirm() {
            var { commissionCostPriceYuan: i } = this;
            var s = this.Gx(i);
            this.t('confirm', {
                commissionCostPriceYuan: s
            });
        }
    }
});
</script>
<style>
.yo .t {
    color: #151516;
    font-size: 36rpx;
    font-weight: 500;
    line-height: 36rpx;
    margin-bottom: 48rpx;
}
.yo .gn {
    align-items: center;
    border-bottom: 2rpx solid #f5f5f5;
    display: flex;
    justify-content: space-between;
    margin: 0 48rpx;
    padding: 32rpx 0;
}
.yo .gn input {
    flex-grow: 1;
}
.yo .gn .aam {
    color: #9c9c9c;
    font-size: 32rpx;
    line-height: 32rpx;
}
</style>
