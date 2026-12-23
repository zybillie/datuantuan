<template>
    <view>
        <c useDefaultBg @close="close" :showClose="false">
            <v class="hno">
                <v class="d5t">
                    <v class="d5u" v-if="vipLevel !== 0">你最新的会员等级为：VIP{{ vipLevel }}</v>
                    <v class="hnp" v-if="vipLevel === 0">团长近期优化了会员规则，完成任务成为团长会员，可享受更多折扣</v>
                    <v class="hnp" v-else>团长近期优化了会员规则，完成任务提升等级享受更多折扣</v>
                </v>
                <v @tap.native="close" class="bh3">知道了</v>
            </v>
        </c>
    </view>
</template>

<script>
import c from '../../../../e/b4/e/a';
import a from '../../../../e/bv/e';
(0, require('../../../../c').p)({
    p: {
        vipLevel: [1, 0]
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
.hno {
    border-radius: 16rpx;
}
.hno .d5t {
    align-items: center;
    border-bottom: 2rpx solid #d2d2d2;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 60rpx 36rpx;
    text-align: center;
    width: 100%;
}
.hno .d5t .d5u {
    color: #151516;
    font-size: 34rpx;
    line-height: 34rpx;
    margin-bottom: 24rpx;
}
.hno .d5t .hnp {
    color: #58595b;
    font-size: 30rpx;
    line-height: 40rpx;
}
.hno .bh3 {
    align-items: center;
    color: #07c160;
    display: flex;
    flex-direction: column;
    font-size: 34rpx;
    height: 96rpx;
    justify-content: center;
    width: 100%;
}
</style>
