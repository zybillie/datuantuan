<template>
    <view>
        <v class="cy0">
            <v class="left">
                <v class="t">{{ '个人主页' }}</v>
                <v class="dl">{{ desc }}</v>
            </v>
            <switch @tap="handleSwitch" :checked="checked" color="#07C160" style="scale: 0.88"></switch>
        </v>
    </view>
</template>

<script>
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {
        name: String,
        title: [0, ''],
        desc: [0, ''],
        checked: [2, false]
    },
    m: {
        handleSwitch() {
            this.t('switch', {
                value: !this.checked,
                name: this.name
            });
        }
    }
});
</script>
<style>
.cy0 {
    align-items: center;
    background-color: #fff;
    display: flex;
    height: 136rpx;
    justify-content: space-between;
    padding: 0 15rpx 0 32rpx;
    width: 100%;
}
.cy0 .left .t {
    color: #151516;
    font-size: 30rpx;
    line-height: 30rpx;
}
.cy0 .left .dl {
    color: #9c9c9c;
    font-size: 26rpx;
    line-height: 26rpx;
    margin-top: 16rpx;
}
</style>
