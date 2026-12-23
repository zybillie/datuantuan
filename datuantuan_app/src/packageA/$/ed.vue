<template>
    <view>
        <button @tap="showSharePanel" class="b-"></button>
        <v @tap.native="showSharePanel" class="auc" v-if="showTip && _showTip">主播喊你分享直播啦，邀请好友一起来看</v>
        <v class="aud" v-if="showTip && _showTip"></v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        showTip: [
            2,
            false,
            function () {
                setTimeout(() => {
                    this.nD();
                }, 5000);
            }
        ]
    },
    d: {
        _showTip: true
    },
    m: {
        nD() {
            this.s({
                _showTip: false
            });
        },
        showSharePanel() {
            this.t('showSharePanel');
        }
    }
});
</script>
<style>
.b- {
    background-color: initial;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0dc6.png.slim.png');
    background-size: contain;
    bottom: 80rpx;
    height: 80rpx;
    position: fixed;
    right: 128rpx;
    width: 80rpx;
    z-index: 4;
}
.b-,
.b-::after {
    border: none;
}
.auc {
    background: #ff6722;
    border-radius: 10rpx;
    bottom: 174rpx;
    color: #fff;
    font-size: 26rpx;
    height: 68rpx;
    line-height: 68rpx;
    padding: 0 20rpx;
    right: 24rpx;
}
.auc,
.aud {
    position: absolute;
    z-index: 10;
}
.aud {
    border-color: #ff6722 transparent transparent;
    border-style: solid;
    border-width: 20rpx 20rpx 0;
    bottom: 164rpx;
    height: 0;
    right: 150rpx;
    width: 0;
}
</style>
