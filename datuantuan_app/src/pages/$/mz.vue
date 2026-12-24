<template>
    <view>
        <e useNew log="9955075" v-if="!isLoading">
            <v @tap.native="close" @touchmove.native.stop.prevent="tu" class="ax4">
                <v class="sku-header" :style="'top: ' + kttHeader.statusBarHeight + 'px; height: ' + (kttHeader.navBarHeight - kttHeader.statusBarHeight) + 'px'">
                    {{ curIdx + 1 }}/{{ total }}
                </v>
                <swiper @change="handleChange" class="ax5" :current="curIdx">
                    <swiper-item v-for="(item, index) in goodsImgList" :key="index">
                        <g externalClass="ax6" mode="aspectFill" :src="item.imageUrl || goodsImg"></g>
                    </swiper-item>
                </swiper>
                <v class="bwt">
                    <v @tap.native.stop.prevent="goToGoods" class="a8x">
                        <v class="t">{{ title }}</v>
                    </v>
                    <v class="ap9">
                        <v class="ep">
                            <text>¥</text>
                            {{ activityPrice }}
                        </v>
                        <v @tap.native="goToGoods" class="btn">跟团购买</v>
                    </v>
                </v>
            </v>
        </e>
    </view>
</template>

<script>
import e from '../../e/b1/b';
import g from '../../e/bz/d';
import a from '../../e/bv/e';
var t = require('../../c');
require('../../n/bh/a');
var s = 'https://promotion.pddpic.com/promo/ktt/wx/4d4f.png.slim.png';
(0, t.p)({
    b: [t.Z],
    p: {
        goodsImgList: [4, []],
        goodsList: [4, []],
        selectedSkuId: [1, 0],
        title: [0, ''],
        activityPrice: [0, ''],
        currentImg: [0, '']
    },
    d: {
        total: 0,
        goodsImg: s,
        curIdx: 0,
        isLoading: true
    },
    lifetimes: {
        attached() {
            var { currentImg: t, goodsImgList: i } = this;
            var o = i.length;
            this.s({
                curIdx: i.findIndex((s) => s.imageUrl === t),
                total: o,
                goodsImg: s,
                isLoading: false
            });
        }
    },
    m: {
        handleChange(s) {
            var { current: i } = (0, t.g)(s);
            this.s({
                curIdx: i
            });
        },
        close() {
            this.t('close');
        },
        goToGoods() {
            this.$click({
                page_el_sn: 9955075
            });
            if (this.goodsList && this.goodsList.length > 1) {
                this.t('goToGoods');
            }
            if (this.goodsList && 1 === this.goodsList.length) {
                this.t('submit');
            }
            this.t('close');
        },
        tu() {}
    }
});
</script>
<style>
.ax4 {
    background-color: #000;
    height: 100vh;
    left: 0;
    position: fixed;
    top: 0;
    width: 100vw;
    z-index: 10001;
}
.ax4 .sku-header {
    align-items: center;
    color: #fff;
    display: flex;
    font-size: 30rpx;
    justify-content: center;
    left: 0;
    line-height: 1;
    position: absolute;
    width: 100%;
    z-index: 99;
}
.ax4 .ax5 {
    height: 100vh;
    padding-top: 418rpx;
    width: 100%;
}
.ax4 .ax5 .ax6 {
    height: 750rpx;
    width: 750rpx;
}
.ax4 .bwt {
    bottom: 306rpx;
    left: 0;
    position: absolute;
    width: 100%;
    z-index: 99;
}
.ax4 .bwt .a8x {
    display: flex;
    padding-left: 32rpx;
    padding-right: 32rpx;
}
.ax4 .bwt .a8x .t {
    color: #fff;
    font-family: PingFangSC-Regular;
    font-size: 28rpx;
    font-weight: 400;
    line-height: 36rpx;
    margin-top: 28rpx;
    max-width: 670rpx;
    overflow: hidden;
    text-align: justify;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.ax4 .bwt .ap9 {
    align-items: center;
    display: flex;
    justify-content: space-between;
    margin-top: 32rpx;
    padding-left: 32rpx;
    padding-right: 32rpx;
}
.ax4 .bwt .ap9 .ep {
    align-items: baseline;
    color: #fff;
    display: flex;
    font-family: ktt-number;
    font-size: 42rpx;
    justify-content: center;
    line-height: 1;
}
.ax4 .bwt .ap9 .ep text {
    font-size: 30rpx;
    line-height: 1;
}
.ax4 .bwt .ap9 .btn {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-family: PingFangSC-Regular;
    font-size: 28rpx;
    height: 60rpx;
    justify-content: center;
    width: 144rpx;
}
</style>
