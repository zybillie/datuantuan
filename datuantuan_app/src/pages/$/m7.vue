<template>
    <view>
        <p slow @close="close" :show="show" title="优惠">
            <v class="dns" slot="body">
                <v class="hcs">
                    <v class="hct" v-for="(item, index) in displayPromotionList" :key="index">
                        <v class="hcu">
                            <a mode="aspectFit" :src="item.icon" vClass="gzs"></a>
                            <text>{{ item.displayName }}</text>
                        </v>

                        <v class="ep">-¥{{ item.discountYuan }}</v>
                    </v>
                </v>
                <v class="vz" v-if="displayPromotionList.length > 1">
                    <text class="hcv">优惠合计：</text>
                    <text class="bq9">-¥{{ totalPromotionPriceYuan }}</text>
                </v>
                <t></t>
            </v>
        </p>
    </view>
</template>

<script>
import p from '../../e/b7/c';
import t from '../../e/b4/a/a';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        show: [2, false],
        displayPromotionList: [4, []],
        totalPromotionPriceYuan: [0, '']
    },
    m: {
        close() {
            this.t('close');
        }
    }
});
</script>
<style>
.dns {
    background-color: #fff;
    min-height: calc(40vh - 108rpx);
    width: 100%;
}
.dns .hcs {
    padding: 32rpx 32rpx 32rpx 30rpx;
}
.dns .hcs .hct {
    align-items: center;
    display: flex;
    justify-content: space-between;
    width: 100%;
}
.dns .hcs .hct:not(:last-child) {
    margin-bottom: 32rpx;
}
.dns .hcs .hct .hcu {
    align-items: center;
    display: flex;
}
.dns .hcs .hct .hcu .gzs {
    height: 32rpx;
    margin-right: 6rpx;
    width: 36rpx;
}
.dns .hcs .hct .hcu text {
    color: #151516;
    font-size: 30rpx;
    line-height: 1;
}
.dns .hcs .hct .ep {
    color: #ff6722;
    font-family: ktt-number;
}
.dns .hcs .hct .ep,
.dns .vz {
    font-size: 30rpx;
    line-height: 1;
}
.dns .vz {
    padding: 32rpx;
    position: relative;
    text-align: right;
}
.dns .vz:before {
    background-color: rgba(0, 0, 0, 0.03);
    content: '';
    height: 1px;
    left: 32rpx;
    position: absolute;
    right: 32rpx;
    top: 0;
}
.dns .vz .hcv {
    color: #151516;
}
.dns .vz .bq9 {
    color: #ff6722;
    font-family: ktt-number;
}
</style>
