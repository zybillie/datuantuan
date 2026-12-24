<template>
    <view>
        <button @tap="showSharePanel" class="ia5"></button>
        <v @tap.native="showSharePanel" class="auc" v-if="showTip && showShareTips">
            <v class="dd">
                <v>开始直播啦，快邀请好友来看</v>
                <v @tap.native.stop.prevent="nD" class="l5">
                    <v class="bq"></v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import a from '../../../../../e/bv/e';
(0, require('../../../../../c').p)({
    p: {
        showShareTips: [2, true]
    },
    d: {
        showTip: true
    },
    m: {
        nD() {
            this.s({
                showTip: false
            });
        },
        showSharePanel() {
            this.nD();
            this.t('showSharePanel');
        }
    }
});
</script>
<style>
.ia5 {
    background-color: initial;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/5699.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    bottom: 80rpx;
    height: 80rpx;
    position: fixed;
    right: 128rpx;
    width: 80rpx;
    z-index: 4;
}
.ia5,
.ia5::after {
    border: none;
}
.auc {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/083e.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    bottom: 164rpx;
    color: #fff;
    font-size: 26rpx;
    height: 72rpx;
    line-height: 26rpx;
    padding-top: 14rpx;
    position: absolute;
    right: 48rpx;
    width: 398rpx;
    z-index: 10;
}
.dd {
    align-items: center;
    display: flex;
    justify-content: center;
}
.l5 {
    padding: 12rpx;
}
.l5 .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/258b.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 16rpx;
    width: 16rpx;
}
</style>
