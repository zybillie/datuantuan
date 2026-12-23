<template>
    <view>
        <i
            customWXContentSlot
            overDialog
            show
            wxModal
            @cancel="cancel"
            @confirm="confirm"
            cancelText="取消"
            confirmText="确认设置"
            title="批量设置商品佣金比例"
            v-if="needSetMultiRate"
        >
            <v class="a5p">
                <v class="item" v-if="noLimitCommissionGoods">
                    <v class="lj">二级帮卖佣金</v>
                    <v class="ckq">
                        <input @blur="Gw" @input="inputChange" placeholder="请输入佣金比例" placeholderClass="v4" type="digit" :value="rate" />
                        <text class="v6">%</text>
                    </v>
                </v>
                <v class="item">
                    <v class="lj">三级帮卖佣金（选填）</v>
                    <v class="ckq">
                        <input data-is-multi @blur="Gw" @input="inputChange" placeholder="请输入佣金比例" placeholderClass="v4" type="digit" :value="multiRate" />
                        <text class="v6">%</text>
                    </v>
                </v>
            </v>
        </i>
        <i @cancel="cancel" @confirm="confirm" cancelClass="s0" cancelText="取消" confirmText="确认设置" modalOptsClass="hn9" v-else>
            <v class="yo">
                <v class="t">批量设置商品佣金比例</v>
                <v class="gn">
                    <input
                        @blur="Gw"
                        @input="inputChange"
                        placeholder="请输入佣金比例"
                        placeholderClass="aam"
                        :style="'text-align: ' + (isCenter ? 'center' : 'left')"
                        type="digit"
                        :value="rate"
                    />
                    <text>%</text>
                </v>
            </v>
        </i>
    </view>
</template>

<script>
import __wtu_imp_i from '../../../../e/cl/b';
import __wtu_imp_a from '../../../../e/bv/e';
var e = require('../../../../@babel/runtime/a');
var i = require('../../../c');
var t = require('../../../../c');
require('../../../../n/bh/a');
var a = /^\d+(\.\d{0,})?$/;
(0, t.p)({
    d: {
        isCenter: false
    },
    p: {
        rate: [0, ''],
        multiRate: [0, ''],
        maxCommissionRate: [1, i.aD],
        needSetMultiRate: [2, false],
        noLimitCommissionGoods: [2, false]
    },
    m: {
        inputChange(i) {
            var { value: a, isMulti: r } = (0, t.g)(i);
            this.s(e(e({}, r ? 'multiRate' : 'rate', a), 'isCenter', '' !== a));
        },
        Gw(i) {
            var { value: a, isMulti: r } = (0, t.g)(i);
            var s = this.Gx(a, r);
            this.s(e(e({}, r ? 'multiRate' : 'rate', s), 'isCenter', '' !== s));
        },
        cancel() {
            this.t('cancel');
        },
        move() {},
        Gx(e, r) {
            var { maxCommissionRate: s } = this;
            var n = r ? i.aF : s;
            var l = 0;
            if ((e = e.trim().replace(/(\.)+/g, '.')) && a.test(e)) {
                var m = e.split('');
                if (m.includes('.')) {
                    var u = m.indexOf('.');
                    l = +('' + +m.slice(0, u).join('') + m.slice(u, u + i.aE + 1).join(''));
                } else {
                    l = +e;
                }
                if (l > n) {
                    l = n;
                    (0, t.h)({
                        title: '佣金比例最高不可超过' + n + '%',
                        icon: 'none'
                    });
                }
            }
            return l;
        },
        confirm() {
            var { rate: e, multiRate: i } = this;
            this.t('confirm', {
                rate: this.Gx(e),
                multiRate: this.Gx(i, true)
            });
        }
    }
});
</script>
<style>
.yo .t {
    color: #151516;
    font-size: 36rpx;
    line-height: 36rpx;
    margin-bottom: 48rpx;
}
.yo .gn {
    align-items: center;
    border-bottom: 2rpx solid #f4f4f4;
    display: flex;
    justify-content: center;
    margin: 0 48rpx;
}
.yo .gn input {
    color: #ff6722;
    width: 210rpx;
}
.yo .gn .aam {
    color: #9c9c9c;
    font-size: 30rpx;
    line-height: 30rpx;
}
.yo .gn text {
    color: #58595b;
    margin-left: 16rpx;
}
.hn9,
.s0 {
    border-color: #f4f4f4 !important;
}
.a5p {
    padding-top: 6rpx;
    text-align: left;
}
.item {
    color: #58595b;
    font-size: 30rpx;
    margin-top: 24rpx;
}
.item:first-child {
    margin-top: 0;
}
.item .lj {
    line-height: 1;
}
.item .ckq {
    align-items: center;
    background-color: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
    display: flex;
    height: 90rpx;
    margin-top: 16rpx;
    padding: 0 24rpx;
}
.item .ckq input {
    flex-grow: 1;
}
.item .ckq .v6 {
    color: #58595b;
    flex-shrink: 0;
    margin-left: 12rpx;
}
</style>
