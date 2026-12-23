<template>
    <view>
        <p show slow @close="hidePanel" title="会员折扣设置">
            <v class="ho_" slot="body">
                <v class="h9 a5b" v-if="!helpSellDiscountEnable">
                    <v>帮卖小团全局会员设置未开启</v>
                    <v @tap.native="GM" class="ho-">
                        前往设置
                        <v class="asx"></v>
                    </v>
                </v>
                <v :class="helpSellDiscountEnable ? '' : 'ab'">
                    <v @tap.native="setDataBooleanChange($event, { path: 'vipDiscountDisable' })" class="h9" data-path="vipDiscountDisable">
                        <v>本团可享受会员折扣</v>
                        <m :disabled="!helpSellDiscountEnable" :select="!vipDiscountDisable && helpSellDiscountEnable"></m>
                    </v>
                    <v @tap.native="setDataBooleanChange($event, { path: 'vipDiscountDisable' })" class="h9" data-path="vipDiscountDisable">
                        <v>本团不可享受会员折扣</v>
                        <m :disabled="!helpSellDiscountEnable" :select="vipDiscountDisable && helpSellDiscountEnable"></m>
                    </v>
                </v>
                <v @tap.native="handleConfirm" class="uo" v-if="helpSellDiscountEnable">确定</v>
                <v @tap.native="GM" class="uo" v-else>前往设置</v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../../../e/b7/c';
import t from '../../../../e/b4/a/a';
import m from '../../../../e/b4/c/a';
import a from '../../../../e/bv/e';
var i = require('../../../../c');
(0, i.p)({
    b: [i.a],
    p: {
        helpSellDiscountEnable: [2, false],
        vipDiscountDisable: [2, false]
    },
    d: {},
    m: {
        hidePanel() {
            this.t('close');
        },
        handleConfirm() {
            this.t('confirm', {
                vipDiscountDisable: this.vipDiscountDisable
            });
        },
        GM() {
            (0, i.O)({
                url: i.L.vipSettingForHelpSell
            });
            this.t('update');
        }
    }
});
</script>
<style>
.ho_ {
    background-color: #fff;
    color: #151516;
    font-size: 32rpx;
    overflow: hidden;
}
.ho_ .ho- {
    align-items: center;
    color: #58595b;
    display: flex;
    justify-content: center;
}
.ho_ .ab {
    color: #9c9c9c;
}
.ho_ .uo {
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    height: 96rpx;
    line-height: 90rpx;
    margin: 112rpx 24rpx 24rpx;
    text-align: center;
}
.h9 {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    height: 112rpx;
    justify-content: space-between;
    padding: 0 40rpx 0 32rpx;
}
.asx {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/bb95.png.slim.png');
    background-position: 100%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    margin-left: 8rpx;
    position: relative;
    width: 24rpx;
}
</style>
