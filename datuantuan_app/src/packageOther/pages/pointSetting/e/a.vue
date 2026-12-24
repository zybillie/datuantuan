<template>
    <view>
        <v class="hw6" v-if="targetKey === 'shareAfterOrderPoint'">
            <text class="a04">团长必读：</text>
            <text>需团员跟团后立即将卡片分享至群聊，群内任意成员点击卡片后，积分发放给分享的团员</text>
            <text @tap="download" class="yw">下载团员宣传素材</text>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {
        targetKey: [0, '']
    },
    d: {
        dialogVisible: false
    },
    lifetimes: {},
    m: {
        download() {
            this.t('download');
        }
    }
});
</script>
<style>
.hw6 {
    color: #9c9c9c;
    font-size: 26rpx;
    font-weight: 400;
    line-height: 34rpx;
    text-align: justify;
}
.hw6 .a04 {
    color: #ff6722;
}
.hw6 .yw {
    color: #07c160;
    margin-left: 10rpx;
}
</style>
