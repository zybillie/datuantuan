<template>
    <view>
        <c :showClose="false" :style="loaded ? '' : 'display: none'">
            <v class="aia">
                <v @tap.native="close" class="bq" v-if="showClose"></v>
                <a :src="qrCodeContainerUrl" vClass="a5z" v-if="qrCodeContainer"></a>
                <a
                    @imgLoadFinish="tV"
                    @longpress.native="t0"
                    :externalStyle="'width: ' + width + 'rpx; height: ' + height + 'rpx;'"
                    :showMenuByLongpress="isPressScan"
                    :src="qrCodeUrl"
                    vClass="a50"
                ></a>
                <v class="a51" v-if="qrCodeContainer">
                    <a @longpress.native="t0" :showMenuByLongpress="isPressScan" :src="qrCodeUrl"></a>
                </v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../e/b4/e/a';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        qrCodeUrl: [0, ''],
        width: [1, 900],
        height: [1, 1200],
        type: [1, 0],
        showClose: [2, true],
        isPressScan: [2, false],
        qrCodeContainer: [2, false]
    },
    d: {
        loaded: false,
        qrCodeContainerUrl: 'https://promotion.pddpic.com/promo/ktt/wx/4f5d.png.slim.png'
    },
    lifetimes: {
        attached() {
            this.t('onConfirmCommonToast');
        }
    },
    m: {
        close() {
            this.t('close');
        },
        tV() {
            this.s({
                loaded: true,
                width: 262,
                height: 260
            });
        }
    }
});
</script>
<style>
.aia {
    position: relative;
}
.aia .bq {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/9b16.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 48rpx;
    position: absolute;
    right: 0;
    top: -16rpx;
    transform: translateY(-100%);
    width: 48rpx;
}
.aia .a5z {
    height: 705rpx;
    width: 528rpx;
}
.aia .a50 {
    left: 50%;
    position: absolute;
    top: 55%;
    transform: translate(-50%, -50%);
}
.aia .a51 {
    height: 90rpx;
    left: 55rpx;
    position: absolute;
    top: 570rpx;
    width: 420rpx;
}
.aia .a51 image {
    height: 100%;
    opacity: 0;
    width: 100%;
}
</style>
