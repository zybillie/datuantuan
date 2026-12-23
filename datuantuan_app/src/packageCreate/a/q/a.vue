<template>
    <view>
        <v class="dos">
            <v @tap.native.stop.prevent="selectCategory" class="dot">
                <v class="bfw">
                    商品品类
                    <text class="dok">*</text>
                </v>
                <v class="dou">{{ showCategoryName || '请选择品类' }}</v>
                <v class="d"></v>
            </v>
            <v class="dov" v-if="qualificationMsg && !canPassQualification">
                <g externalClass="cqp" src="https://promotion.pddpic.com/promo/ktt/wx/324ddf.png.slim.png"></g>
                <v class="dow">
                    <v>{{ qualificationMsg }}</v>
                    <v class="cxj" v-if="missingQualificationAuditing">资质审核中，通过后即可发布商品</v>
                    <v @tap.native="handleCheck" class="dox" v-else>
                        <block v-if="checkType === 2">立即签署</block>
                        <block v-else>立即上传</block>
                    </v>
                </v>
            </v>
        </v>
    </view>
</template>

<script>
import g from '../../../e/bz/d';
import a from '../../../e/bv/e';
(0, require('../../../c').p)({
    p: {
        showCategoryName: [0, ''],
        qualificationMsg: [0, ''],
        canPassQualification: [2, false],
        checkType: [1, 0],
        missingQualificationAuditing: [2, false]
    },
    d: {},
    m: {
        handleCheck() {
            this.t('handleCheck');
        },
        selectCategory() {
            this.t('select');
        }
    }
});
</script>
<style>
.dos {
    background: #fff;
    border-bottom: 1px solid rgba(0, 0, 0, 0.03);
    padding: 24rpx 32rpx;
}
.dos .dot {
    align-items: center;
    color: #151516;
    display: flex;
    justify-content: space-between;
    min-height: 42rpx;
    position: relative;
}
.dos .dot,
.dos .dot .dou {
    font-size: 30rpx;
    line-height: 1;
}
.dos .dot .dou {
    color: #58595b;
    flex-grow: 1;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.dos .dot .bfw {
    flex-shrink: 0;
    line-height: 1;
    white-space: nowrap;
    width: 176rpx;
}
.dos .dot .bfw .dok {
    color: #ff6722;
}
.dos .dot .d {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/756d.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    flex-shrink: 0;
    height: 48rpx;
    margin-left: 8rpx;
    width: 24rpx;
}
.dos .dov {
    align-items: flex-start;
    background: #fff9e4;
    border-radius: 8rpx;
    display: flex;
    justify-content: space-between;
    margin-top: 16rpx;
    padding: 20rpx 16rpx;
    width: 686rpx;
}
.dos .cqp {
    height: 30rpx;
    transform: translateY(4rpx);
    width: 30rpx;
}
.dos .dow {
    color: #ff6722;
    font-size: 26rpx;
    line-height: 38rpx;
    width: 616rpx;
}
.dos .dow .cxj {
    border-top: 1px solid rgba(0, 0, 0, 0.03);
    font-size: 28rpx;
    font-weight: 700;
    line-height: 1;
    margin-top: 16rpx;
    padding-top: 20rpx;
}
.dos .dow .dox {
    align-items: center;
    background: #ff6722;
    border-radius: 8rpx;
    color: #fff;
    display: flex;
    font-size: 26rpx;
    height: 50rpx;
    justify-content: center;
    line-height: 1;
    margin-top: 12rpx;
    width: 136rpx;
}
</style>
