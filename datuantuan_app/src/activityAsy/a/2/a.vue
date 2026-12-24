<template>
    <view>
        <c @close="closeFansCardDialog" closeType="act">
            <v class="bll">
                <v class="blm">{{ fansCard.cardDesc || '加我微信，联系我更方便' }}</v>
                <a showMenuByLongpress mode="aspectFill" :src="fansCard.cardUrl" vClass="bln"></a>
                <v class="blo">{{ fansCard.cardName }}</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import a from '../../../e/bv/e';
(0, require('../../../c').p)({
    p: {
        fansCard: [3, {}]
    },
    m: {
        closeFansCardDialog() {
            this.t('close');
        }
    }
});
</script>
<style>
.bll {
    align-items: center;
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2151.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    display: flex;
    flex-direction: column;
    height: 764rpx;
    padding-top: 164rpx;
    width: 600rpx;
}
.bll .blm {
    color: #58595b;
    font-size: 28rpx;
    line-height: 40rpx;
    max-width: 460rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.bll .bln {
    height: 360rpx;
    margin-top: 40rpx;
    width: 360rpx;
}
.bll .blo {
    color: #58595b;
    font-size: 32rpx;
    font-weight: 700;
    line-height: 40rpx;
    margin-top: 20rpx;
    max-width: 360rpx;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
</style>
