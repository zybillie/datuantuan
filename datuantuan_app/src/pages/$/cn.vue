<template>
    <view>
        <e useNew @onImpr="onImpr" v-if="paymentList && paymentList.length > 0">
            <v class="v7">
                <v @tap.native="oH" class="v9" v-if="isV2">
                    使用
                    <a :src="PAYMENT_INFO[selectedPaymentInfo.payMethod].icon"></a>
                    {{ PAYMENT_INFO[selectedPaymentInfo.payMethod].desc }}，更换支付方式
                    <v class="v_"></v>
                </v>
                <block v-else>
                    <v
                        @tap.native="handleChange($event, { payMethod: item.payMethod })"
                        class="v-"
                        :data-pay-method="item.payMethod"
                        v-for="(item, index) in paymentList"
                        :key="index"
                    >
                        <v class="wa" :style="'background-image: url(' + PAYMENT_INFO[item.payMethod].icon + ')'"></v>

                        <v class="wb">{{ PAYMENT_INFO[item.payMethod].desc }}</v>

                        <v class="wc" v-if="selectedPaymentInfo.payMethod === item.payMethod"></v>
                    </v>
                </block>
            </v>
        </e>
        <p show slow @close="oH" title="选择支付方式" v-if="showChangePanel">
            <v class="v7 v8" slot="body">
                <v @tap.native="handleChange($event, { payMethod: item.payMethod })" class="v-" :data-pay-method="item.payMethod" v-for="(item, index) in paymentList" :key="index">
                    <v class="wa" :style="'background-image: url(' + PAYMENT_INFO[item.payMethod].icon + ')'"></v>

                    <v class="wb">{{ PAYMENT_INFO[item.payMethod].desc }}</v>

                    <v class="wc" v-if="selectedPaymentInfo.payMethod === item.payMethod"></v>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import __wtu_imp_e from '../../e/b1/b';
import p from '../../e/b7/c';
import __wtu_imp_t from '../../e/b4/a/a';
import __wtu_imp_a from '../../e/bv/e';
var t = require('../../@babel/runtime/a');
var e = require('../../c');
var a = require('./hg.js');
var n = t(
    t({}, a.P.WECHAT, {
        icon: (0, e.u)('wx/e44f'),
        desc: '微信支付'
    }),
    a.P.FRIEND_PAY,
    {
        icon: (0, e.u)('wx/a92a'),
        desc: '微信好友代付'
    }
);
var h = t(t({}, a.P.WECHAT, 'customWechatPayBtn'), a.P.FRIEND_PAY, 'customFriendPayBtn');
(0, e.p)({
    p: {
        paymentList: [
            4,
            [],
            function (t) {
                if (t && 0 !== t.length) {
                    t.find((t) => t.payMethod === this.selectedPaymentInfo.payMethod) ||
                        this.onChange({
                            payMethod: t[0].payMethod
                        });
                }
            }
        ],
        trackingInfo: [
            3,
            {
                customPaymentSelector: null,
                customFriendPayBtn: null,
                customWechatPayBtn: null
            }
        ],
        isV2: [2, false]
    },
    d: {
        PAYMENT_INFO: n,
        selectedPaymentInfo: {
            payMethod: ''
        },
        showChangePanel: false
    },
    lifetimes: {
        attached() {
            var { paymentList: t } = this;
            if (t && 0 !== t.length) {
                this.onChange({
                    payMethod: t[0].payMethod
                });
            }
        }
    },
    m: {
        handleChange(t) {
            var { payMethod: a } = (0, e.g)(t);
            var { trackingInfo: n, showChangePanel: o } = this;
            var s = n[h[a]];
            if (s) {
                this.$click({
                    page_el_sn: s
                });
            }
            this.onChange({
                payMethod: a
            });
            if (o) {
                this.oH();
            }
        },
        onChange(t) {
            var { payMethod: e } = t;
            var { selectedPaymentInfo: a } = this;
            if ((a || {}).payMethod !== e) {
                this.s({
                    selectedPaymentInfo: {
                        payMethod: e
                    }
                });
                this.t('change', {
                    paymentInfo: {
                        payMethod: e
                    }
                });
            }
        },
        onImpr() {
            if (this.trackingInfo.customPaymentSelector) {
                this.$impr({
                    page_el_sn: this.trackingInfo.customPaymentSelector
                });
            }
        },
        oH() {
            this.s({
                showChangePanel: !this.showChangePanel
            });
        }
    }
});
</script>
<style>
.v7 {
    background-color: #fff;
    width: 100%;
}
.v7.v8 {
    height: 338rpx;
}
.v7 .v9 {
    align-items: center;
    color: #58595b;
    display: flex;
    font-size: 24rpx;
    height: 72rpx;
    justify-content: center;
    line-height: 1;
}
.v7 .v9 image {
    height: 32rpx;
    margin: 0 8rpx;
    width: 32rpx;
}
.v7 .v9 .v_ {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/b8a3.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 24rpx;
    margin-left: 4rpx;
    width: 24rpx;
}
.v7 .v- {
    align-items: center;
    display: flex;
    height: 110rpx;
    padding: 0 32rpx;
    position: relative;
    width: 100%;
}
.v7 .v- .wa {
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-right: 22rpx;
    width: 48rpx;
}
.v7 .v- .wb {
    color: #151516;
    flex-grow: 1;
    font-size: 32rpx;
}
.v7 .v- .wc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9e98.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 40rpx;
    width: 40rpx;
}
.v7 .v-:not(:last-child):after {
    background-color: rgba(0, 0, 0, 0.03);
    bottom: 0;
    content: '';
    height: 1px;
    left: 32rpx;
    position: absolute;
    right: 0;
}
</style>
