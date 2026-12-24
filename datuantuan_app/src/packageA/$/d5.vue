<template>
    <view>
        <v @tap.native="showGoodsList" class="aqi">
            <a :src="imgUtil.getCDNImgURL('wx/a97b')" vClass="aqj"></a>
            <v class="aql" v-if="showEditTips"></v>
            <v class="aqk" v-else-if="goodsCount">{{ goodsCount }}</v>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        goodsCount: [1, 0],
        showEditTips: [2, false]
    },
    d: {},
    m: {
        showGoodsList() {
            this.$click({
                page_el_sn: 2674680
            });
            this.t('onShowGoodsList');
        }
    }
});
</script>
<style>
.aqi {
    bottom: 80rpx;
    height: 80rpx;
    position: fixed;
    right: 24rpx;
    width: 80rpx;
    z-index: 4;
}
.aqi .aqj {
    height: 100%;
    width: 100%;
}
.aqi .aqk {
    align-items: center;
    background-color: #ff6722;
    border: 1rpx solid #fff;
    border-radius: 16rpx;
    box-sizing: border-box;
    color: #fff;
    display: flex;
    font-size: 22rpx;
    height: 32rpx;
    justify-content: center;
    min-width: 32rpx;
    padding: 0 8rpx;
    right: -6rpx;
    width: -webkit-fit-content;
    width: fit-content;
}
.aqi .aqk,
.aqi .aql {
    position: absolute;
    top: -12rpx;
}
.aqi .aql {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/0f0c.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 60rpx;
    right: -2rpx;
    transform: translateY(-100%);
    width: 258rpx;
}
</style>
