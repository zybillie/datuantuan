<template>
    <view>
        <v class="r5">
            <v class="sk">
                <j>
                    <g lazyLoad externalClass="un" resizeWidth="160" :src="goodsInfo.goodsCover || defaultImg"></g>
                </j>
                <lb :goodsInfo="goodsInfo"></lb>
            </v>
            <v class="age">
                <v class="z_">
                    <v class="_a">{{ goodsInfo.goodsName }}</v>
                    <v class="_i" v-if="goodsInfo.goodsDesc">{{ goodsInfo.goodsDesc }}</v>
                    <v class="ag8" v-if="goodsInfo.totalSoldQuantity">
                        <v class="ag9">已团{{ goodsInfo.totalSoldQuantity }}</v>
                    </v>
                </v>
                <v class="aha">
                    <v class="ep" v-if="goodsInfo.priceInterval[0] && goodsInfo.priceInterval[0] !== '0'">
                        ￥
                        <block v-if="goodsInfo.priceInterval[0] !== goodsInfo.priceInterval[1]">{{ goodsInfo.priceInterval[0] }}-{{ goodsInfo.priceInterval[1] }}</block>
                        <block v-else>{{ goodsInfo.priceInterval[0] }}</block>
                    </v>
                    <v class="_v" v-if="goodsInfo.selectSkuName">/{{ goodsInfo.selectSkuName }}</v>
                    <v @tap.native="handleClick" class="dn8">{{ btnText }}</v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../e/b6/b';
import g from '../../../e/bz/d';
import lb from '../g/a';
import a from '../../../e/bv/e';
var t = require('../../../c');
(0, t.p)({
    p: {
        goodsInfo: [3, {}],
        btnText: [3, '添加赠品']
    },
    d: {
        defaultImg: (0, t.ed)()
    },
    m: {
        handleClick() {
            this.t('onBtnClick');
        }
    }
});
</script>
<style>
.r5 {
    display: flex;
}
.r5 .sk {
    border-radius: 8rpx;
    flex-shrink: 0;
    margin-right: 16rpx;
    overflow: hidden;
    position: relative;
}
.r5 .sk,
.r5 .sk .un {
    height: 184rpx;
    width: 184rpx;
}
.r5 .sk .un {
    display: block;
}
.r5 .age {
    flex-grow: 1;
    min-height: 184rpx;
    padding-bottom: 66rpx;
    position: relative;
    width: 200rpx;
}
.r5 .age ._a {
    font-size: 30rpx;
}
.r5 .age ._a,
.r5 .age ._i {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.r5 .age ._i {
    color: #9c9c9c;
    font-size: 26rpx;
}
.r5 .age .aha {
    align-items: center;
    bottom: 0;
    display: flex;
    justify-content: space-between;
    left: 0;
    position: absolute;
    right: 0;
}
.r5 .age .ep {
    color: #ff6722;
    flex-shrink: 0;
    font-size: 32rpx;
}
.r5 .age ._v {
    color: #9c9c9c;
    flex: 1;
    font-size: 24rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 20rpx;
}
.r5 .age .dn8 {
    align-items: center;
    border: 1px solid rgba(7, 193, 96, 0.5);
    border-radius: 8rpx;
    color: #07c160;
    display: flex;
    flex-shrink: 0;
    font-size: 28rpx;
    height: 52rpx;
    justify-content: center;
    margin-left: 24rpx;
    width: 164rpx;
}
.r5 .age .dn8::before {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/c328.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    content: '';
    height: 24rpx;
    margin-right: 4rpx;
    width: 24rpx;
}
</style>
