<template>
    <view>
        <c useDefaultBg @close="handleClose" closeType="inner">
            <v class="emk">
                <v class="cj">向新账号发送绑定邀请</v>
                <v class="eml">对方同意绑定后，将建立新旧账号的绑定关系，绑定成功后可以发起迁移</v>
                <a mode="aspectFit" src="bn/2b90aa" vClass="bh1"></a>
                <v class="dnd">*仅能绑定1个账号，绑定后不支持修改</v>
                <button @tap="handleClose" class="lm" openType="share">发送邀请</button>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../e/b4/e/a';
import a from '../../../e/bv/e';
(0, require('../../../c').p)({
    m: {
        handleClose() {
            this.t('close');
        }
    }
});
</script>
<style>
.emk {
    align-items: center;
    background: #fff;
    border-radius: 16rpx;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    padding: 40rpx;
    width: 580rpx;
}
.emk .cj {
    color: #151516;
    font-size: 34rpx;
    font-weight: 700;
    line-height: 46rpx;
    text-align: center;
}
.emk .eml {
    color: #58595b;
    font-size: 30rpx;
    line-height: 44rpx;
    margin-top: 24rpx;
    text-align: center;
}
.emk .bh1 {
    background-color: #f0f0f0;
    display: block;
    height: 400rpx;
    margin-top: 20rpx;
    overflow: hidden;
    width: 498rpx;
}
.emk .dnd {
    color: #ff6722;
    font-size: 28rpx;
    line-height: 40rpx;
    margin-top: 20rpx;
    text-align: center;
}
.emk .lm {
    align-items: center;
    background: var(--theme-color-green, #07c160);
    border: none;
    border-radius: 8rpx;
    box-sizing: border-box;
    color: #fff;
    display: flex;
    font-size: 34rpx;
    height: 90rpx;
    justify-content: center;
    line-height: 90rpx;
    margin-top: 20rpx;
    padding: 0;
    width: 500rpx;
}
.emk .lm::after {
    border: none;
}
</style>
