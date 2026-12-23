<template>
    <view>
        <v class="icx" v-if="pickUpInfo.showPickUp">
            <v class="icy" v-if="pickUpInfo.showEntrance">
                <v class="d95">
                    <v class="icz">
                        方式1：预约上门取件
                        <v @tap.native.stop.prevent="V6" class="icw"></v>
                    </v>
                    <v @tap.native="clickPickUpCreate" class="ic0 aq3">{{ pickUpInfo.entranceButton }}</v>
                </v>
                <v class="fl"></v>
                <v class="d95">
                    <v class="icz">方式2：自己联系快递寄回，需填写快递单号</v>
                    <v class="gr1" v-if="afterSalesInfo.returnGoodsAddress">
                        <v class="ic2">
                            <v class="bn9">退货地址：{{ afterSalesInfo.returnGoodsAddress.name }} {{ afterSalesInfo.returnGoodsAddress.mobile }}</v>
                            <v class="ic3">
                                <text>{{ afterSalesInfo.returnGoodsAddress.province }}</text>
                                <text>{{ afterSalesInfo.returnGoodsAddress.city }}</text>
                                <text>{{ afterSalesInfo.returnGoodsAddress.district }}</text>
                                <text>{{ afterSalesInfo.returnGoodsAddress.address }}</text>
                            </v>
                        </v>
                        <v @tap.native.stop.prevent="V8" class="ga">复制</v>
                    </v>
                    <v @tap.native.stop.prevent="addReturnExpress" class="ic0 ic1">填写快递单号</v>
                </v>
            </v>
            <v @tap.native.stop.prevent="clickPickUpDetail" class="ic4" v-if="pickUpInfo.mailOrderSn">
                <v class="fo">
                    <v class="ic5">
                        <v class="ic6">上门取件</v>
                        <v @tap.native.stop.prevent="V6" class="icw"></v>
                    </v>
                    <v class="ic7">
                        <v class="ic8">寄件详情</v>
                        <v class="ic9"></v>
                    </v>
                </v>
                <v class="b2w" v-if="pickUpInfo.mailOrderStatus === RETURN_MAIL_ORDER_STATUS.DISPATCH">
                    待快递员上门取件
                    <text class="ic_">查看取件码</text>
                </v>
                <v class="b2w" v-else-if="pickUpInfo.mailOrderStatus === RETURN_MAIL_ORDER_STATUS.TAKE">已取件，待快递员确认运费</v>
                <v
                    class="b2w"
                    v-else-if="
                        (pickUpInfo.mailOrderStatus === RETURN_MAIL_ORDER_STATUS.RETURN_MAIL_NO || pickUpInfo.mailOrderStatus === RETURN_MAIL_ORDER_STATUS.GOT) &&
                        pickUpInfo.mailOrderPayStatus !== RETURN_MAIL_ORDER_PAY_STATUS.PAID
                    "
                >
                    快递员已取件
                    <text class="ic_">请支付运费</text>
                </v>
            </v>
            <v @tap.native.stop.prevent="V7" class="ic-">
                <v class="ida">退货须知</v>
                <v class="ev"></v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../../../e/bv/e';
var e = require('../../../../../c');
require('../../../../../n/bh/a');
var i = require('../../../../c');
(0, e.p)({
    p: {
        pickUpInfo: [3, {}],
        afterSalesInfo: [3, {}]
    },
    d: {
        RETURN_MAIL_ORDER_STATUS: {
            DISPATCH: 2,
            TAKE: 3,
            RETURN_MAIL_NO: 4,
            GOT: 9
        },
        RETURN_MAIL_ORDER_PAY_STATUS: {
            PAID: 3
        }
    },
    m: {
        clickPickUpCreate() {
            this.t('clickPickUpCreate');
        },
        addReturnExpress() {
            this.t('addReturnExpress');
        },
        clickPickUpDetail() {
            this.t('clickPickUpDetail');
        },
        V6() {
            this.$click({
                page_el_sn: i.bV.PICK_UP_INTRODUCTION
            });
            (0, e.O)({
                url: e.L.pickUpExplanation
            });
        },
        V7() {
            this.$click({
                page_el_sn: i.bV.RETURN_GOODS_NOTE
            });
            (0, e.eA)(e.a6.KTT_EXPRESS_BAN_NOTE);
        },
        V8() {
            var { afterSalesInfo: i } = this;
            var t = i.returnGoodsAddress;
            var { province: a = '', city: r = '', district: c = '', address: s = '', name: _ = '', mobile: T = '' } = t || {};
            (0, e.P)({
                data: _ + ' ' + T + ' ' + (a + r + c + s)
            });
        }
    }
});
</script>
<style>
.icw {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c21f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 32rpx;
    margin-left: 8rpx;
    width: 32rpx;
}
.icx {
    line-height: 1;
}
.icx .icy {
    background-color: #fff;
    border-bottom: 1px solid #f7f7f7;
    padding: 0 32rpx;
}
.icx .icy .d95 {
    padding: 40rpx 0;
}
.icx .icy .d95 .icz {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 36rpx;
}
.icx .icy .d95 .ic0 {
    align-items: center;
    border-radius: 8rpx;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    margin-top: 40rpx;
    overflow: hidden;
    width: 100%;
}
.icx .icy .d95 .ic0.aq3 {
    background-color: var(--theme-color-green, #07c160);
    color: #fff;
}
.icx .icy .d95 .ic0.ic1 {
    border: 1px solid rgba(7, 193, 96, 0.5);
    color: var(--theme-color-green, #07c160);
}
.icx .icy .gr1 {
    align-items: center;
    background: #f7f7f7;
    border-radius: 8rpx;
    display: flex;
    justify-content: space-between;
    line-height: 1;
    margin-top: 32rpx;
    padding: 24rpx;
}
.icx .icy .gr1 .ic2 {
    color: #58595b;
    font-size: 28rpx;
    line-height: 44rpx;
}
.icx .icy .gr1 .ic2 .bn9 {
    align-items: center;
    display: flex;
}
.icx .icy .gr1 .ic2 .ic3 {
    white-space: pre-wrap;
}
.icx .icy .gr1 .ga {
    align-items: center;
    border: 1px solid rgba(0, 0, 0, 0.24);
    border-radius: 8rpx;
    color: #58595b;
    display: flex;
    flex-shrink: 0;
    font-size: 26rpx;
    height: 42rpx;
    justify-content: center;
    line-height: 1;
    margin-left: 32rpx;
    width: 84rpx;
}
.icx .icy .fl {
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
}
.icx .ic4 {
    background-color: #fff;
    margin-bottom: 24rpx;
}
.icx .ic4 .fo {
    height: 96rpx;
    justify-content: space-between;
    padding: 0 32rpx;
}
.icx .ic4 .fo,
.icx .ic4 .fo .ic5 {
    align-items: center;
    display: flex;
}
.icx .ic4 .fo .ic5 .ic6 {
    color: #151516;
    font-size: 32rpx;
    font-weight: 700;
}
.icx .ic4 .fo .ic7 {
    align-items: center;
    display: flex;
}
.icx .ic4 .fo .ic7 .ic8 {
    color: #9c9c9c;
    font-size: 28rpx;
    margin-right: 8rpx;
}
.icx .ic4 .fo .ic7 .ic9 {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 24rpx;
}
.icx .ic4 .b2w {
    align-items: center;
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #151516;
    display: flex;
    font-size: 32rpx;
    font-weight: 700;
    height: 144rpx;
    justify-content: center;
    line-height: 1;
    width: 100%;
}
.icx .ic4 .b2w .ic_ {
    color: var(--theme-color-green, #07c160);
    margin-left: 24rpx;
}
.icx .ic- {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: 92rpx;
    justify-content: space-between;
    margin-bottom: 24rpx;
    padding: 0 32rpx;
}
.icx .ic- .ida {
    color: #58595b;
    font-size: 28rpx;
    line-height: 1;
}
.icx .ic- .ev {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/993f.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    width: 24rpx;
}
</style>
