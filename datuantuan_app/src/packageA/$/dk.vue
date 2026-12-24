<template>
    <view>
        <v
            :class="'ahw ' + (fade ? 'us' : '') + ' ' + (beautify ? 'ahx' : '')"
            :style="topValueInFixedPosition ? 'top: ' + topValueInFixedPosition : ''"
            v-if="display && toastMessage"
        >
            <text>{{ toastMessage }}</text>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        topValueInFixedPosition: [0, ''],
        beautify: [2, false],
        display: [
            2,
            false,
            function (s, t) {
                if (true === s && false === t) {
                    setTimeout(
                        () =>
                            this &&
                            this.s &&
                            this.s({
                                fade: true
                            }),
                        100
                    );
                } else {
                    if (false === s && true === t) {
                        setTimeout(
                            () =>
                                this &&
                                this.s &&
                                this.s({
                                    fade: false
                                }),
                            100
                        );
                    }
                }
            }
        ],
        toastMessage: [0, '']
    },
    d: {
        fade: false
    }
});
</script>
<style>
.ahw {
    background-color: rgba(0, 0, 0, 0.8);
    border-radius: 10rpx;
    box-shadow: 0 0 48rpx -2rpx #383838;
    color: #f0f0f0;
    font-size: 32rpx;
    left: 50%;
    max-width: 100%;
    opacity: 0;
    padding: 20rpx;
    position: fixed;
    top: 50%;
    transform: translate(-50%, -50%);
    transition: opacity 0.3s ease;
    width: 60%;
    z-index: 999999999;
}
.ahw,
.ahw.ahx {
    text-align: center;
}
.ahw.ahx {
    align-items: center;
    background-color: initial;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/003d.png.slim.png');
    background-repeat: no-repeat;
    background-size: 100% 100%;
    box-shadow: none;
    color: #fff;
    display: flex;
    font-size: 30rpx;
    height: 132rpx;
    justify-content: center;
    padding: 0 12rpx;
    width: 399rpx;
}
.ahw.us {
    opacity: 1;
}
</style>
