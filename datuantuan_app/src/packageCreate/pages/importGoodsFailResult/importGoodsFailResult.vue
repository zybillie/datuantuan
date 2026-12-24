<template>
    <view>
        <r style="display: contents">
            <el usePlace title="导入商品反馈"></el>
            <v class="d9i">
                <v class="d9j"></v>
                <v>已成功导入{{ successCount }}个商品</v>
            </v>
            <v class="mj">
                <v>
                    <text class="ll">以下{{ skuCodeDuplicateGoodsCount }}个商品由于商品编码重复，导入失败。</text>
                    已为您展示重复的商品规格及对应商品编码，您可以截图保存，返回团购修改商品编码。
                </v>
                <v class="d9k">
                    <v class="d9l">导入失败的商品规格</v>
                    <v class="d9l">重复的商品规格</v>
                </v>
                <v class="d9m" v-for="(item, index) in failList" :key="index">
                    <v class="d9n">
                        <j externalClass="fj" mode="aspectFill" :src="item.importVo.goodsCover || defaultGoodsImg"></j>
                        <v class="adg">
                            <v class="d0">{{ item.importVo.goodsName }}</v>
                            <v class="a-o">
                                规格：
                                <block v-if="item.importVo.skuSpecList.length">
                                    <block v-for="(skuSpec, idx) in item.importVo.skuSpecList" :key="idx">{{ idx !== 0 ? ',' : '' }}{{ skuSpec.name }}</block>
                                </block>
                                <block v-else>无</block>
                            </v>
                            <v class="d9o ll">商品编码：{{ item.importVo.skuCode }}</v>
                            <v class="d9p">来源：{{ item.importVo.sourceFrom }}</v>
                        </v>
                    </v>

                    <v class="d9n">
                        <j externalClass="fj" mode="aspectFill" :src="item.targetVo.goodsCover || defaultGoodsImg"></j>
                        <v class="adg">
                            <v class="d0">{{ item.targetVo.goodsName }}</v>
                            <v class="a-o">
                                规格：
                                <block v-if="item.targetVo.skuSpecList.length">
                                    <block v-for="(skuSpec, idx) in item.targetVo.skuSpecList" :key="idx">{{ idx !== 0 ? ',' : '' }}{{ skuSpec.name }}</block>
                                </block>
                                <block v-else>无</block>
                            </v>
                            <v class="d9o ll">商品编码：{{ item.targetVo.skuCode }}</v>
                            <v class="d9p">来源：商品库</v>
                        </v>
                    </v>
                </v>
            </v>
            <t></t>
        </r>
    </view>
</template>

<script>
var s = require('../../$/a5');
var e = require('../../../c');
var o = require('../../c');
(0, s.p)({
    pageProperties: o.cX,
    data: {
        defaultGoodsImg: (0, e.ed)(),
        successCount: 0,
        failList: []
    },
    onLoad() {
        this.$eventChannel.on('onImportGoodsSuccess', (s) => {
            var { importGoodsNum: e, failList: o, skuCodeDuplicateGoodsCount: t } = s;
            this.setData({
                successCount: e,
                failList: o,
                skuCodeDuplicateGoodsCount: t
            });
        });
    }
});
</script>
<style>
page {
    background-color: #fff;
}
.d9i {
    font-size: 32rpx;
    height: 184rpx;
    line-height: 1;
    padding: 40rpx 0;
    text-align: center;
}
.d9i .d9j {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/d366.png.slim.png');
    background-repeat: no-repeat;
    background-size: contain;
    height: 56rpx;
    margin: 0 auto 16rpx;
    width: 56rpx;
}
.mj {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    padding: 32rpx;
}
.mj .ll {
    color: #fa5151;
}
.mj .d9k {
    background-color: rgba(0, 0, 0, 0.04);
    border-radius: 4rpx 0 0 4rpx;
    display: flex;
    margin-top: 16rpx;
}
.mj .d9k .d9l {
    font-size: 24rpx;
    height: 56rpx;
    line-height: 56rpx;
    padding-left: 24rpx;
    width: 50%;
}
.mj .d9m {
    display: flex;
    margin-top: 24rpx;
}
.mj .d9m .d9n {
    display: flex;
    justify-content: flex-start;
    padding-left: 24rpx;
    width: 50%;
}
.mj .d9m .fj {
    border-radius: 8rpx;
    height: 64rpx;
    width: 64rpx;
}
.mj .d9m .adg {
    font-size: 22rpx;
    line-height: 1;
    margin-left: 6rpx;
}
.mj .d9m .d0 {
    color: #151516;
    font-size: 24rpx;
    margin-bottom: 12rpx;
}
.mj .d9m .d9o {
    margin: 8rpx 0;
}
.mj .d9m .a-o,
.mj .d9m .d0,
.mj .d9m .d9o,
.mj .d9m .d9p {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 236rpx;
}
</style>
