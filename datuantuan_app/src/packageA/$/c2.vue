<template>
    <view>
        <v class="abc" v-if="goodsStatusTipList.length || goodsList.length">
            <v class="abk" v-if="goodsStatusTipList.length">
                <v @tap.native="pI($event, { idx: index })" class="goods-info-item" :data-idx="index" v-for="(item, index) in goodsStatusTipList" :key="index">
                    <v class="s7">
                        <a mode="aspectFill" :src="item.picUrl" vClass="abl"></a>
                        <v class="abm">
                            <a :src="item.hintInfo.url" vClass="abn"></a>
                            <text class="lj">{{ item.hintInfo.label }}</text>
                        </v>
                    </v>

                    <v class="_a">{{ item.goodsName }}</v>

                    <v class="abo">
                        <text class="azy">¥</text>
                        {{ item.fmtPrice }}
                    </v>
                </v>
            </v>
            <v @tap.native="showGoodsList" class="abd" v-else>
                <v class="abe" v-for="(item, index) in goodsList" :key="index">
                    <a :src="item.imgUrl"></a>

                    <v class="ep">
                        <v class="abf">￥{{ item.fmtPrice }}</v>
                    </v>
                </v>
                <v class="abe" v-if="goodsCount">
                    <v class="abg">
                        <v class="abh">{{ goodsCount }}</v>
                        <v class="abi">全部商品</v>
                    </v>
                </v>
            </v>
            <v class="abj"></v>
        </v>
    </view>
</template>

<script>
import a from '../../e/bv/e';
var s = require('../../c');
require('../../n/bh/a');
(0, s.p)({
    p: {
        goodsStatusTipList: [4, []],
        goodsList: [4, []],
        goodsCount: [1, 0]
    },
    m: {
        showGoodsList() {
            this.t('showGoodsList');
        },
        pI(o) {
            var { idx: t } = (0, s.g)(o);
            var { goodsId: i, hintType: d } = this.goodsStatusTipList[t];
            if (2 === d) {
                this.t('showIntroDetail', {
                    goodsId: i
                });
            } else {
                this.showGoodsList();
            }
        }
    }
});
</script>
<style>
.abc {
    bottom: 180rpx;
    position: fixed;
    right: 24rpx;
    z-index: 11;
}
.abc .abd {
    align-items: center;
    background-color: #fff;
    border-radius: 12rpx;
    display: flex;
    justify-content: space-between;
    padding: 12rpx;
}
.abc .abe {
    height: 112rpx;
    margin-right: 8rpx;
    position: relative;
}
.abc .abe:last-child {
    margin-right: 0;
}
.abc .abe image {
    border-radius: 8rpx;
    height: 112rpx;
    width: 112rpx;
}
.abc .abe .ep {
    background: linear-gradient(transparent, #000);
    border-radius: 0 0 8rpx 8rpx;
    bottom: 0;
    color: #fff;
    display: flex;
    flex-direction: column;
    font-size: 20rpx;
    font-weight: 500;
    height: 60rpx;
    justify-content: flex-end;
    left: 0;
    line-height: 22rpx;
    position: absolute;
    text-align: center;
    width: 112rpx;
}
.abc .abe .ep .abf {
    padding-bottom: 8rpx;
}
.abc .abe .abg {
    align-items: center;
    background-color: #ffefe8;
    border-radius: 8rpx;
    display: flex;
    flex-direction: column;
    height: 112rpx;
    justify-content: center;
    width: 112rpx;
}
.abc .abe .abg .abh {
    color: #ff6722;
    font-size: 36rpx;
    font-weight: 500;
    line-height: 36rpx;
}
.abc .abe .abg .abi {
    color: #ff6722;
    font-size: 22rpx;
    line-height: 22rpx;
    margin-top: 8rpx;
}
.abc .abj {
    border-color: #fff transparent transparent;
    border-style: solid;
    border-width: 10rpx 10rpx 0;
    bottom: -10rpx;
    height: 0;
    position: absolute;
    right: 30rpx;
    width: 0;
    z-index: 11;
}
.abc .abk {
    align-items: center;
    background-color: #fff;
    border-radius: 12rpx;
    display: flex;
    overflow: hidden;
}
.abc .abk .s7 {
    padding: 8rpx;
    position: relative;
}
.abc .abk .abl,
.abc .abk .s7 {
    border-radius: 8rpx 8rpx 0 0;
    overflow: hidden;
}
.abc .abk .abl {
    display: block;
    height: 168rpx;
    width: 168rpx;
}
.abc .abk .abm {
    align-items: center;
    background: rgba(255, 103, 34, 0.8);
    border-radius: 4rpx;
    display: inline-flex;
    left: 16rpx;
    padding: 4rpx 8rpx;
    position: absolute;
    top: 16rpx;
}
.abc .abk .abm .abn {
    height: 22rpx;
    margin-right: 4rpx;
    width: 22rpx;
}
.abc .abk .abm .lj {
    color: #fff;
    font-size: 22rpx;
    line-height: 1;
}
.abc .abk ._a {
    color: #151516;
    font-size: 22rpx;
    line-height: 1;
    max-width: 168rpx;
    overflow: hidden;
    padding: 4rpx 8rpx;
    text-overflow: ellipsis;
    white-space: nowrap;
    word-break: break-all;
}
.abc .abk .abo {
    align-items: center;
    background: #07c160;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 24rpx;
    font-weight: 700;
    height: 42rpx;
    justify-content: center;
    line-height: 1;
    margin: 8rpx;
}
</style>
