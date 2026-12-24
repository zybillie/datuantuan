<template>
    <view>
        <v class="kq" v-if="!isFocus && !searchInputText">
            <swiper autoplay circular vertical @change="changeIndex" class="kr" :current="curRecommendIndex" interval="5000">
                <swiper-item v-for="(item, index) in carouselList" :key="index">
                    <v class="ks">{{ item.goodsName }}</v>
                </swiper-item>
            </swiper>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        carouselList: [3, []],
        searchInputText: [0, ''],
        curRecommendIndex: [1, 0],
        isFocus: [
            2,
            false,
            function (e) {
                if (e) {
                    var { carouselList: c, index: s } = this;
                    this.t('onSearchCarouselFocus', {
                        curRecommendInfo: c[s] || {},
                        curRecommendIndex: s
                    });
                }
            }
        ]
    },
    d: {
        placeholder: '',
        index: 0,
        isFocus: false
    },
    lifetimes: {
        ready() {},
        detached() {}
    },
    m: {
        changeIndex(e) {
            this.s({
                index: e.detail.current
            });
        }
    }
});
</script>
<style>
.kq .kr {
    align-items: center;
    display: flex;
    flex-direction: row;
    height: 76rpx;
    justify-content: flex-start;
    margin-left: 78rpx;
    position: absolute;
    width: 604rpx;
}
.kq .kr .ks {
    color: #9c9c9c;
    font-size: 32rpx;
    height: 76rpx;
    line-height: 76rpx;
    max-width: 604rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
</style>
