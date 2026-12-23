<template>
    <view>
        <c @close="handleClose" :showClose="false">
            <v class="gk">
                <v class="t">图片装饰</v>
                <v class="ah-">图片装饰主要用于团购商品列表，突出商品特性，吸引用户下单（添加装饰不影响用户查看图片详情)</v>
                <v class="a4j"></v>
                <v @tap.native="handleClose" class="fp"></v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {},
    d: {},
    lifetimes: {},
    m: {
        handleClose() {
            this.t('close');
        }
    }
});
</script>
<style>
.gk {
    background: #fff;
    border-radius: 16rpx;
    padding: 48rpx 40rpx;
    position: relative;
    width: 580rpx;
}
.gk .fp {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/2858.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: 48rpx 48rpx;
    height: 96rpx;
    position: absolute;
    right: 0;
    top: 0;
    width: 96rpx;
}
.t {
    color: #151516;
    font-size: 34rpx;
    line-height: 1;
    text-align: center;
}
.ah-,
.t {
    margin-bottom: 24rpx;
}
.ah- {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 36rpx;
}
.a4j {
    background-image: url('https://promotion.pddpic.com/promo/ktt/wx/4fb4.png.slim.png');
    background-position: 50%;
    background-repeat: no-repeat;
    background-size: contain;
    height: 280rpx;
    width: 500rpx;
}
</style>
