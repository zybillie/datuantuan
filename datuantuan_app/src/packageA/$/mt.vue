<template>
    <view>
        <p overHeader show slow @close="close" title="产品数字标识">
            <scroll-view scrollY class="bv-" slot="body">
                <v class="t">国家编码中心已核验商品资质，资质符合国家标准</v>
                <block v-for="(item, index) in skuCertificationList" :key="index">
                    <v class="bwa">
                        <v class="ly"></v>
                        {{ item.skuName }}
                    </v>

                    <g lazyLoad externalClass="uz" mode="widthFix" :src="item.skuQuantityIdentifyUrl"></g>
                </block>
                <t deltaHeight="48"></t>
            </scroll-view>
        </p>
    </view>
</template>

<script>
import p from '../../e/b7/c';
import t from '../../e/b4/a/a';
import g from '../../e/bz/d';
import a from '../../e/bv/e';
(0, require('../../c').p)({
    p: {
        skuCertificationList: [4, []]
    },
    d: {},
    m: {
        close() {
            this.t('close');
        }
    }
});
</script>
<style>
.bv- {
    background: #fff;
    height: 53vh;
    padding: 0 32rpx;
    width: 100%;
}
.bv- .t {
    color: #58595b;
    padding-top: 32rpx;
}
.bv- .bwa,
.bv- .t {
    font-size: 28rpx;
    line-height: 1;
}
.bv- .bwa {
    align-items: center;
    color: #151516;
    display: flex;
    font-weight: 700;
    margin-top: 40rpx;
}
.bv- .bwa .ly {
    background: rgba(0, 0, 0, 0.16);
    border-radius: 50%;
    height: 8rpx;
    margin-right: 12rpx;
    width: 8rpx;
}
.bv- .uz {
    margin-top: 24rpx;
    width: 686rpx;
}
</style>
