<template>
    <view>
        <v class="z2">
            <v class="b9d">
                <v class="t">赠品</v>
                <v class="z">
                    <v @tap.native="handleEdit" class="bm1">编辑</v>
                    <v @tap.native="handleDelete" class="bm1">删除</v>
                </v>
            </v>
            <v class="r5">
                <v class="sk" v-if="goodsInfo.goodsCover">
                    <j>
                        <g lazyLoad externalClass="un" resizeWidth="180" :src="goodsInfo.goodsCover"></g>
                    </j>
                </v>
                <v class="age">
                    <v class="_a">{{ goodsInfo.goodsName }}</v>
                    <v class="agp">
                        <text class="dtb">库存{{ goodsInfo.quantityType === 1 ? '不限' : goodsInfo.totalQuantity }}</text>
                        <text class="dtb" v-if="goodsInfo.soldQuantity">已售{{ goodsInfo.soldQuantity }}</text>
                        <text class="dtb" v-if="goodsInfo.reserveQuantity">预占{{ goodsInfo.reserveQuantity }}</text>
                        <text class="dtb">可售{{ goodsInfo.quantityType === 1 ? '不限' : goodsInfo.quantity }}</text>
                    </v>
                    <v class="ep">
                        <v>
                            ¥
                            <text class="e9z">0</text>
                        </v>
                        <v class="_z" v-if="goodsInfo.marketPriceYuan">
                            <v class="a62">¥</v>
                            {{ goodsInfo.marketPriceYuan }}
                            <v class="_0"></v>
                        </v>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import j from '../../../../e/b6/b';
import g from '../../../../e/bz/d';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {
        goodsInfo: [3, {}]
    },
    m: {
        handleEdit() {
            this.t('onEdit');
        },
        handleDelete() {
            this.t('onDelete');
        }
    }
});
</script>
<style>
.z2 {
    background: rgba(0, 0, 0, 0.03);
    border-radius: 8rpx;
}
.z2 .b9d {
    align-items: center;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    display: flex;
    justify-content: space-between;
    line-height: 1;
    padding: 24rpx;
}
.z2 .b9d .t {
    color: #151516;
    font-size: 30rpx;
}
.z2 .b9d .z {
    align-items: center;
    display: flex;
}
.z2 .b9d .bm1 {
    border: 1px solid hsla(0, 0%, 61%, 0.5);
    border-radius: 8rpx;
    color: #58595b;
    font-size: 28rpx;
    margin-left: 24rpx;
    padding: 6rpx 10rpx;
}
.r5 {
    display: flex;
    padding: 24rpx;
}
.r5 .sk {
    border-radius: 6rpx;
    flex-shrink: 0;
    margin-right: 16rpx;
    overflow: hidden;
    position: relative;
}
.r5 .sk,
.r5 .sk .un {
    height: 112rpx;
    width: 112rpx;
}
.r5 .sk .un {
    display: block;
}
.r5 .age {
    flex-grow: 1;
    height: 112rpx;
    line-height: 44rpx;
    transform: translateY(-8rpx);
}
.r5 .age ._a {
    color: #151516;
    font-size: 28rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.r5 .age .agp {
    color: #58595b;
    font-size: 24rpx;
    line-height: 40rpx;
}
.r5 .age .agp .dtb {
    margin-right: 16rpx;
}
.r5 .age .ep {
    align-items: flex-end;
    color: #ff6722;
    display: flex;
    font-size: 28rpx;
}
.r5 .age .e9z {
    margin-left: 2rpx;
}
.r5 .age ._z {
    color: #9c9c9c;
    display: flex;
    font-size: 24rpx;
    line-height: 40rpx;
    margin-left: 8rpx;
    position: relative;
}
.r5 .age ._0 {
    background: hsla(0, 0%, 61%, 0.9);
    height: 1px;
    left: 0;
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 100%;
}
</style>
