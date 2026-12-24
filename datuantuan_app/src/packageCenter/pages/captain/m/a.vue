<template>
    <view>
        <c useDefaultBg @close="close">
            <v class="hlc">
                <a :src="captainData.avatar"></a>
                <v class="gn">
                    <v class="j">{{ captainData.nickName || captainData.userName || '' }}</v>
                    邀请你成为管理员
                </v>
                <v @tap.native="confirm" class="lm">接受邀请</v>
                <v @tap.native="close" class="fp">暂不接受，先看看</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {
        captainData: [3, {}]
    },
    m: {
        confirm() {
            this.t('confirm');
        },
        close() {
            this.t('close');
        }
    }
});
</script>
<style>
.hlc {
    align-items: center;
    display: flex;
    flex-direction: column;
    padding: 48rpx 0 28rpx;
}
.hlc image {
    border-radius: 50%;
    height: 108rpx;
    margin-bottom: 20rpx;
    width: 108rpx;
}
.hlc .gn {
    align-items: center;
    color: #151516;
    display: flex;
    font-size: 32rpx;
    height: 40rpx;
    line-height: 40rpx;
    margin-bottom: 44rpx;
}
.hlc .gn .j {
    max-width: 8em;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}
.hlc .lm {
    background: var(--theme-color-green, #07c160);
    border-radius: 8rpx;
    color: #fff;
    font-size: 34rpx;
    font-weight: 400;
    height: 90rpx;
    line-height: 90rpx;
    margin-bottom: 4rpx;
}
.hlc .fp,
.hlc .lm {
    text-align: center;
    width: 502rpx;
}
.hlc .fp {
    color: #9c9c9c;
    font-size: 26rpx;
    height: 66rpx;
    line-height: 66rpx;
}
</style>
