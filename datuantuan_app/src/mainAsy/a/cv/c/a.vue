<template>
    <view>
        <v :class="'d63 ' + (hideSide ? 't6' : '')" v-if="show">
            <v class="e9h">
                <g @tap.native="handleClose" externalClass="hfk" src="https://promotion.pddpic.com/promo/ktt/wx/f448.png.slim.png"></g>
                <g externalClass="cn2 e3p" src="https://promotion.pddpic.com/promo/ktt/wx/1249.png.slim.png" v-if="hideSide"></g>
                <g @tap.native="handleClick" externalClass="cn2" src="https://promotion.pddpic.com/promo/ktt/wx/4d41.gif" v-else></g>
            </v>
        </v>
    </view>
</template>

<script>
import g from '../../../../e/bz/d';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {
        show: [2, false],
        hideSide: [2, false]
    },
    m: {
        handleClick() {
            this.t('click');
        },
        handleClose() {
            this.t('close');
        }
    }
});
</script>
<style>
.d63 {
    bottom: 344rpx;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    opacity: 1;
    position: fixed;
    right: 12rpx;
    transition: transform 0.4s linear;
    width: 112rpx;
    z-index: 202;
}
.d63.t6 {
    opacity: 0.6;
    transform: translateX(84rpx);
}
.cn2 {
    transform: translateX(8rpx);
}
.cn2,
.cn2.e3p {
    height: 130rpx;
    width: 130rpx;
}
.e9h {
    align-items: flex-end;
    display: flex;
    flex-direction: column;
}
.e9h .hfk {
    height: 24rpx;
    transform: translateX(-4rpx);
    width: 24rpx;
}
</style>
